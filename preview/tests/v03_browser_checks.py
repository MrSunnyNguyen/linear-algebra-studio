"""Browser interaction checks against the real Java API via a local HTTP test bridge."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
import requests

assets = Path(__file__).resolve().parents[1] / 'assets'
origin = os.environ.get('LAS_PREVIEW_URL','http://127.0.0.1:8080')
output = Path(__file__).resolve().parents[1] / 'screenshots'
output.mkdir(exist_ok=True)
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
    page = browser.new_page(viewport={'width':1440,'height':1000},device_scale_factor=1)
    page.set_default_timeout(6000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    def api(path,body):
        r = requests.post(origin+path,headers={'Content-Type':'application/json'},data=body,timeout=10)
        return {'ok':r.ok,'status':r.status_code,'data':r.json()}
    page.expose_function('testApi',api)
    page.set_content('<html><head><meta charset="UTF-8"><style>'+ (assets/'styles.css').read_text() +'</style></head><body><div id="root"></div></body></html>')
    page.evaluate('''() => {const store=new Map();Object.defineProperty(window,'localStorage',{value:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)}});window.fetch=async (path,opts)=>{const r=await testApi(path,opts.body);return {ok:r.ok,status:r.status,json:async()=>r.data}};}''')
    for name in ['react.js','react-dom.js','app.js']:
        page.add_script_tag(content=(assets/name).read_text())
    page.wait_for_selector('.metrics')
    page.get_by_role('button',name='Overview',exact=True).click()
    assert page.locator('.topic-card').count()==7
    page.locator('nav').get_by_role('button',name='Learning library',exact=True).click()
    assert page.locator('.lesson-entry').count()==45
    page.locator('nav').get_by_role('button',name='Row reduction',exact=True).click()
    assert page.locator('.paper-step').count()>1
    page.get_by_role('button',name='Overview',exact=True).click()
    page.screenshot(path=str(output/'dashboard.png'),full_page=True)
    for name in ['Matrix calculator','Vector calculator','Linear systems','Vector spaces','Transformations','Eigenanalysis','Abstract spaces']:
        page.locator('nav').get_by_role('button',name=name,exact=True).click()
        for button in page.locator('.operation-tabs button').all():
            label = button.inner_text()
            button.click()
            page.get_by_role('button',name='Calculate →',exact=True).click()
            page.wait_for_selector('.answer-section',timeout=8000)
            assert not page.locator('.error').count(),label
            assert page.locator('.paper-step').count()>=3,label
            assert page.locator('.visual-result svg').count()>0,label
            print('UI PASS',label,flush=True)
    page.locator('nav').get_by_role('button',name='Matrix calculator',exact=True).click()
    page.get_by_role('button',name='Multiplication',exact=True).click()
    page.get_by_role('button',name='Calculate →',exact=True).click()
    page.wait_for_selector('.answer-section')
    page.evaluate('window.scrollTo(0,0)')
    page.screenshot(path=str(output/'matrix.png'),full_page=False)
    page.locator('#worked-solution').screenshot(path=str(output/'solution.png'))
    page.get_by_label('A 1,1',exact=True).fill('abc')
    assert page.get_by_role('button',name='Calculate →',exact=True).is_disabled()
    assert page.get_by_label('A 1,2',exact=True).input_value()=='2'
    page.get_by_label('A 1,1',exact=True).fill('1/3')
    page.get_by_role('button',name='Calculate →',exact=True).click()
    page.wait_for_selector('.answer-section')
    assert page.locator('.answer-section .math-fraction').count()>0
    page.locator('nav').get_by_role('button',name='Transformations',exact=True).click()
    page.get_by_role('button',name='Linear transformation',exact=True).click()
    page.get_by_role('button',name='Rotate 90°',exact=True).click()
    page.get_by_role('button',name='Explore Mode',exact=True).click()
    page.get_by_role('button',name='Calculate →',exact=True).click()
    page.wait_for_selector('.vector-view')
    assert '(-2, 1)' in page.locator('.vector-view').first.inner_text()
    page.get_by_role('button',name='Settings',exact=True).click()
    page.get_by_role('button',name='Dark',exact=True).click()
    page.get_by_role('button',name='Tiếng Việt',exact=True).click()
    page.get_by_role('button',name='Đóng',exact=True).click()
    assert page.locator('.studio').get_attribute('data-theme')=='dark'
    assert page.locator('html').get_attribute('lang')=='vi'
    assert 'Created by: Minh Nhat Nguyen' in page.locator('footer').inner_text()
    assert 'Instructor: Luke Rawlings' in page.locator('footer').inner_text()
    page.screenshot(path=str(output/'transform-dark.png'),full_page=True)
    page.set_viewport_size({'width':390,'height':844})
    assert not page.evaluate('document.documentElement.scrollWidth > innerWidth')
    page.screenshot(path=str(output/'mobile.png'),full_page=True)
    assert not errors,errors
    print('PASS: seven workspace categories, all 45 calculator UI examples, validation, exact edited input, 90-degree rotation, theme/language, credits, mobile width.')
    browser.close()

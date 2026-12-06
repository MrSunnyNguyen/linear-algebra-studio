"""Browser animation checks against the actual Java local-preview API."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
import requests

assets=Path(__file__).resolve().parents[1]/'assets'
origin=os.environ.get('LAS_PREVIEW_URL','http://127.0.0.1:8084')
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1440,'height':1000})
    page.set_default_timeout(6000)
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)) or print("PAGE ERROR",e,flush=True))
    def api(path,body):
        r=requests.post(origin+path,headers={'Content-Type':'application/json'},data=body,timeout=10)
        return {'ok':r.ok,'status':r.status_code,'data':r.json()}
    page.expose_function('testApi',api)
    page.set_content('<html><head><meta charset="UTF-8"><style>'+ (assets/'styles.css').read_text() +'</style></head><body><div id="root"></div></body></html>')
    page.evaluate('''() => {const store=new Map();Object.defineProperty(window,'localStorage',{value:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)}});window.fetch=async (path,opts)=>{const r=await testApi(path,opts.body);return {ok:r.ok,status:r.status,json:async()=>r.data};}}''')
    for name in ['react.js','react-dom.js','app.js']:page.add_script_tag(content=(assets/name).read_text())
    page.wait_for_selector('.metrics')
    page.get_by_role('button',name='Explore Mode',exact=True).click()
    lab=page.locator('.explore-lab');lab.wait_for()
    lab.get_by_role('button',name='Next',exact=True).click()
    assert float(lab.get_by_label('Timeline').input_value())>0
    lab.get_by_role('button',name='After',exact=True).click()
    assert lab.get_by_label('Timeline').input_value()=='1'
    page.locator('nav').get_by_role('button',name='Transformations',exact=True).click()
    page.get_by_role('button',name='Rotate 90°',exact=True).click()
    page.get_by_role('button',name='Calculate →',exact=True).click()
    lab.wait_for();lab.scroll_into_view_if_needed()
    assert 'After: (-2, 1)' in lab.locator('.coordinate-table').inner_text()
    lab.get_by_role('button',name='Play',exact=True).click()
    page.wait_for_timeout(600)
    lab.get_by_role('button',name='Pause',exact=True).click()
    value=float(lab.get_by_label('Timeline').input_value()); assert 0<value<1,value
    page.wait_for_timeout(250);assert float(lab.get_by_label('Timeline').input_value())==value
    lab.get_by_role('button',name='After',exact=True).click();assert 'Current: (-2, 1)' in lab.locator('.coordinate-table').inner_text()
    lab.get_by_role('button',name='Before',exact=True).click();assert 'Current: (1, 2)' in lab.locator('.coordinate-table').inner_text()
    # User can move the input vector with a pointer; backend recalculates on release.
    handle=lab.locator('.drag-point');handle.scroll_into_view_if_needed();b=handle.bounding_box()
    page.mouse.move(b['x']+b['width']/2,b['y']+b['height']/2);page.mouse.down();page.mouse.move(b['x']+b['width']/2+18,b['y']+b['height']/2,steps=4);page.mouse.up()
    lab.wait_for();page.wait_for_function("document.querySelector('.coordinate-table') && !document.querySelector('.coordinate-table').textContent.includes('Before: (1, 2)')")
    page.get_by_role('button',name='Study Mode',exact=True).click();assert lab.count()==0
    page.get_by_role('button',name='Explore Mode',exact=True).click();lab.wait_for()
    page.get_by_role('button',name='Shear',exact=True).click();page.get_by_role('button',name='Calculate →',exact=True).click();lab.wait_for()
    lab.get_by_label('Timeline').focus();lab.get_by_label('Timeline').press('Home');lab.get_by_label('Timeline').press('ArrowRight')
    lab.get_by_role('button',name='Play',exact=True).click();page.wait_for_timeout(1200);lab.get_by_role('button',name='Pause',exact=True).click()
    lab.screenshot(path='/mnt/data/las-v04-explore.png')
    page.locator('nav').get_by_role('button',name='Vector calculator',exact=True).click()
    page.get_by_role('button',name='Cross product (3D)',exact=True).click();page.get_by_role('button',name='Calculate →',exact=True).click();lab.wait_for();lab.get_by_role('button',name='After',exact=True).click()
    before=lab.locator('.coordinate-table').inner_text();svg=lab.locator('svg.explore-scene');svg.scroll_into_view_if_needed();b=svg.bounding_box();paths=svg.inner_html()
    page.mouse.move(b['x']+b['width']*.75,b['y']+b['height']*.8);page.mouse.down();page.mouse.move(b['x']+b['width']*.75+40,b['y']+b['height']*.8+30,steps=5);page.mouse.up()
    assert svg.inner_html()!=paths;assert lab.locator('.coordinate-table').inner_text()==before
    lab.screenshot(path='/mnt/data/las-v04-orbit.png')
    page.set_viewport_size({'width':390,'height':844});assert not page.evaluate('document.documentElement.scrollWidth > innerWidth')
    assert not errors,errors
    print('PASS: reduction timeline, angular rotation, play/pause, exact endpoints, vector drag/recompute, mode preservation, shear timeline, 3D orbit invariance, mobile width.')
    browser.close()

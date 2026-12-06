from playwright.sync_api import sync_playwright
from pathlib import Path
import requests
import os
base=Path(__file__).resolve().parents[1]/'assets'
origin=os.environ.get('LAS_PREVIEW_URL','http://127.0.0.1:8080')
output=Path(__file__).resolve().parents[1]/'screenshots'
output.mkdir(exist_ok=True)
html='<html><head><meta charset="UTF-8"><style>'+ (base/'styles.css').read_text() +'</style></head><body><div id="root"></div></body></html>'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox']); page=b.new_page(viewport={'width':1440,'height':1080},device_scale_factor=1)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 def api(path,body):
  response=requests.post(origin+path,headers={'Content-Type':'application/json'},data=body,timeout=8)
  return {'ok':response.ok,'status':response.status_code,'data':response.json()}
 page.expose_function('testApi',api)
 page.set_content(html)
 page.evaluate('''() => {const store=new Map();Object.defineProperty(window,'localStorage',{value:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)}});window.fetch=async (path,opts)=>{const r=await testApi(path,opts.body);return {ok:r.ok,status:r.status,json:async()=>r.data}};}''')
 for name in ['react.js','react-dom.js','app.js']:page.add_script_tag(content=(base/name).read_text())
 print("errors",errors,"body",page.locator("body").inner_text()[:400]);
 page.wait_for_selector('.metrics',timeout=7000)
 print('metrics',page.locator('.metrics').inner_text());page.screenshot(path=str(output/'light.png'),full_page=True)
 page.get_by_role('button',name='Next →').click();print('step',page.locator('.operation-label').inner_text());page.get_by_role('button',name='Settings').click();page.get_by_role('button',name='Dark',exact=True).click();page.get_by_role('button',name='Tiếng Việt').click();page.screenshot(path=str(output/'dark.png'),full_page=True)
 page.get_by_role('button',name='Đóng').click();page.get_by_role('button',name='Chế độ khám phá').click();page.screenshot(path=str(output/'explore.png'),full_page=True)
 page.locator('input[aria-label="A 1,1"]').fill('1/0');assert page.locator('input[aria-label="A 1,1"]').get_attribute('aria-invalid')=='true';assert page.get_by_role('button',name='Tính toán RREF').is_disabled();assert page.locator('input[aria-label="A 1,2"]').input_value()=='2';page.locator('input[aria-label="A 1,1"]').fill('1/3');page.get_by_role('button',name='Tính toán RREF').click();page.wait_for_function("!document.querySelector('.notice') && document.querySelector('.metrics')"); print('new metrics',page.locator('.metrics').inner_text());assert page.locator('.studio').get_attribute('data-theme')=='dark';assert page.locator('html').get_attribute('lang')=='vi';assert page.evaluate("localStorage.getItem('las.lang')")=='vi';assert page.evaluate("localStorage.getItem('las.theme')")=='dark';assert page.locator('.studio').get_attribute('data-mode')=='explore';print('browser checks passed')
 page.set_viewport_size({'width':390,'height':844});page.screenshot(path=str(output/'mobile.png'),full_page=True); print('horizontal overflow',page.evaluate('document.documentElement.scrollWidth > innerWidth'));print('page errors',errors);assert not errors;b.close()

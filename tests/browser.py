from pathlib import Path
import sys,json
from playwright.sync_api import sync_playwright
file=Path('dist/index.html').resolve()
with sync_playwright() as pw:
    b=pw.chromium.launch()
    ctx=b.new_context(viewport={'width':1360,'height':1040})
    assert not ctx.cookies()
    p=ctx.new_page()
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    r=p.goto(sys.argv[1] if len(sys.argv)>1 else file.as_uri())
    if len(sys.argv)>1:
        assert r.status==200 and r.body()==file.read_bytes()
    assert '0.428 K' in p.inner_text('#peak'),errors
    assert p.locator('circle').count()==4
    p.screenshot(path='assets/study.png',full_page=True)
    p.select_option('#mode','uniform')
    assert '1.075 K' in p.inner_text('#peak')
    p.select_option('#loss','0')
    p.select_option('#lag','3')
    p.set_viewport_size({'width':390,'height':844})
    p.locator('#budget').press('Home')
    assert p.locator('circle').count()==2
    with p.expect_download() as f:p.click('#save')
    data=json.loads(f.value.path().read_text())
    assert data['settings']['budget']==2 and data['settings']['lags'][-1]==3
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert not errors,errors
    b.close()

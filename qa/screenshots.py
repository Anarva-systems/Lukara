import subprocess, time, asyncio
from playwright.async_api import async_playwright
srv = subprocess.Popen(['npx','vite','preview','--port','4173','--strictPort'],cwd='app',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(4)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
        for name, vp, mobile in [('desktop',{'width':1440,'height':900},False),('mobile',{'width':390,'height':844},True)]:
            ctx = await b.new_context(viewport=vp, is_mobile=mobile, has_touch=mobile)
            pg = await ctx.new_page(); errs=[]; failed=[]
            pg.on('console', lambda m: errs.append(m.text) if m.type in ('error','warning') else None)
            pg.on('pageerror', lambda e: errs.append('PAGEERROR '+str(e)))
            pg.on('requestfailed', lambda r: failed.append(r.url))
            await pg.goto('http://localhost:4173/', wait_until='networkidle'); await pg.wait_for_timeout(2500)
            await pg.screenshot(path=f'shots/v2_{name}_hero.png')
            vids = await pg.evaluate("[...document.querySelectorAll('#hero video')].map(v=>({paused:v.paused,t:+v.currentTime.toFixed(2),ready:v.readyState,w:v.videoWidth}))")
            await pg.wait_for_timeout(800)
            vids2 = await pg.evaluate("[...document.querySelectorAll('#hero video')].map(v=>+v.currentTime.toFixed(2))")
            h = await pg.evaluate('document.documentElement.scrollHeight'); y=0
            while y<h: await pg.evaluate(f'window.scrollTo(0,{y})'); await pg.wait_for_timeout(100); y+=500
            await pg.evaluate('window.scrollTo(0,0)'); await pg.wait_for_timeout(500)
            await pg.screenshot(path=f'shots/v2_{name}_full.png', full_page=True)
            broken = await pg.evaluate("[...document.images].filter(i=>i.offsetParent!==null && (!i.complete||i.naturalWidth===0)).map(i=>i.src)")
            overflow = await pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            print(name,'h',h,'| videos',vids,'-> t after 0.8s',vids2,'| console',errs,'| failed',failed,'| broken',broken,'| overflow',overflow)
            await ctx.close()
        await b.close()
try: asyncio.run(main())
finally: srv.terminate()

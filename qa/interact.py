import subprocess, time, asyncio, urllib.request
from playwright.async_api import async_playwright
srv = subprocess.Popen(['npx','vite','preview','--port','4173','--strictPort'],cwd='app',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(4)
R=[]
def ok(name,cond,extra=''): R.append(('PASS' if cond else 'FAIL',name,extra))
U='http://localhost:4173'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
        ctx = await b.new_context(viewport={'width':1440,'height':900}, permissions=['clipboard-read','clipboard-write'])
        pg = await ctx.new_page(); errs=[]
        pg.on('console', lambda m: errs.append(m.text) if m.type in('error','warning') else None)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(U, wait_until='networkidle'); await pg.wait_for_timeout(1500)
        # --- logo & favicon wiring
        ok('header shows the vector wordmark', await pg.locator('header svg[aria-label="Lukara"]').count()==1)
        ok('footer shows the vector wordmark', await pg.locator('footer svg[aria-label="Lukara"]').count()==1)
        icons = await pg.evaluate("[...document.querySelectorAll('link[rel~=icon],link[rel=apple-touch-icon]')].map(l=>l.href)")
        statuses = [urllib.request.urlopen(u).status for u in icons]
        ok('favicon svg/png + apple-touch resolve 200', len(icons)==3 and all(s==200 for s in statuses), f'{icons}')
        svg = urllib.request.urlopen(U+'/favicon.svg').read().decode()
        ok('favicon is real vector (no embedded raster)', '<path' in svg and '<image' not in svg and 'base64' not in svg)
        ok('logo.svg is real vector', 'base64' not in urllib.request.urlopen(U+'/logo.svg').read().decode())
        # --- anchors
        for h in ['#shop','#categories','#store','#instagram','#main']: ok(f'anchor {h} exists', await pg.locator(h).count()==1)
        # --- hero video + controls
        t1 = await pg.evaluate("[...document.querySelectorAll('#hero video')].map(v=>v.currentTime)"); await pg.wait_for_timeout(700)
        t2 = await pg.evaluate("[...document.querySelectorAll('#hero video')].map(v=>v.currentTime)")
        ok('3 hero videos playing on desktop', len(t1)==3 and all(b_>a_ for a_,b_ in zip(t1,t2)), f'{t1}->{t2}')
        await pg.get_by_role('button',name='Pause video').click(); await pg.wait_for_timeout(300)
        ok('Pause video pauses all clips', await pg.evaluate("[...document.querySelectorAll('#hero video')].every(v=>v.paused)"))
        await pg.get_by_role('button',name='Play video').click(); await pg.wait_for_timeout(500)
        ok('Play video resumes', await pg.evaluate("[...document.querySelectorAll('#hero video')].every(v=>!v.paused)"))
        # --- header states
        ok('header transparent over hero', 'bg-transparent' in await pg.locator('header').get_attribute('class'))
        await pg.evaluate("window.scrollTo(0, 1200)"); await pg.wait_for_timeout(600)
        ok('header turns solid after hero', 'bg-white' in await pg.locator('header').get_attribute('class'))
        ok('hero videos pause when off-screen', await pg.evaluate("[...document.querySelectorAll('#hero video')].every(v=>v.paused)"))
        # --- filters + URL
        await pg.get_by_role('button',name='Knitwear (3)').click()
        ok('Knitwear chip -> 3 pieces', await pg.locator('#shop ul li').count()==3)
        ok('URL reflects filter', 'category=knitwear' in pg.url, pg.url)
        await pg.get_by_role('button',name='All (16)').click()
        ok('All -> 16 pieces, param cleared', await pg.locator('#shop ul li').count()==16 and 'category' not in pg.url)
        await pg.locator('#categories a', has_text='Ethnic Wear').click(); await pg.wait_for_timeout(900)
        ok('category tile filters to ethnic (3)', await pg.locator('#shop ul li').count()==3)
        top = await pg.evaluate("document.getElementById('shop').getBoundingClientRect().top"); ok('scrolled to the grid', -80<top<260, f'{top:.0f}')
        pg2 = await ctx.new_page(); await pg2.goto(U+'/?category=outerwear', wait_until='networkidle'); ok('deep link ?category=outerwear -> 2', await pg2.locator('#shop ul li').count()==2); await pg2.close()
        # sticky filter bar stays visible while scrolling the grid
        await pg.get_by_role('button',name='All (16)').click(); await pg.evaluate("window.scrollTo(0, document.getElementById('shop').offsetTop+900)"); await pg.wait_for_timeout(400)
        fb = await pg.evaluate("document.querySelector('#shop [role=group]').getBoundingClientRect().top"); ok('filter bar sticks under header', 60<fb<110, f'{fb:.0f}')
        # --- bag
        await pg.evaluate("window.scrollTo(0, document.getElementById('shop').offsetTop+300)"); await pg.wait_for_timeout(300)
        cards = pg.locator('#shop ul li')
        await cards.nth(0).hover(); await cards.nth(0).get_by_role('button').click(); await cards.nth(1).hover(); await cards.nth(1).get_by_role('button').click()
        ok('header bag count = 2', 'Bag (2)' in (await pg.locator('header').inner_text()).replace('\n',' '))
        ok('card button toggles to In bag', 'In bag' in await cards.nth(0).get_by_role('button').inner_text())
        await pg.locator('header').get_by_role('button',name='Bag').click(); await pg.wait_for_timeout(600)
        ok('drawer opens (modal) with 2 items', await pg.evaluate("document.querySelector('dialog.bag').open") and await pg.locator('dialog.bag li').count()==2)
        await pg.screenshot(path='shots/v2_desktop_bag.png')
        await pg.get_by_role('button',name='Copy bag list').click(); await pg.wait_for_timeout(300)
        clip = await pg.evaluate('navigator.clipboard.readText()'); ok('Copy bag list writes clipboard', clip.startswith('Lukara Closet bag') and clip.count('- ')==2, repr(clip[:50]))
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300); ok('Esc closes drawer', not await pg.evaluate("document.querySelector('dialog.bag').open"))
        await pg.locator('header').get_by_role('button',name='Bag').click(); await pg.wait_for_timeout(400)
        await pg.locator('dialog.bag').get_by_role('button',name='Remove').first.click(); ok('Remove -> 1 item', await pg.locator('dialog.bag li').count()==1); await pg.keyboard.press('Escape')
        await pg.reload(wait_until='networkidle'); ok('bag persists after reload', 'Bag (1)' in (await pg.locator('header').inner_text()).replace('\n',' '))
        # --- instagram rail
        await pg.locator('#instagram').scroll_into_view_if_needed(); before = await pg.evaluate("document.querySelector('#instagram ul').scrollLeft")
        await pg.get_by_role('button',name='Next posts').click(); await pg.wait_for_timeout(900); after = await pg.evaluate("document.querySelector('#instagram ul').scrollLeft")
        ok('Next posts scrolls the rail', after>before, f'{before}->{after}')
        for _ in range(4): await pg.get_by_role('button',name='Next posts').click(); await pg.wait_for_timeout(500)
        await pg.wait_for_timeout(800)
        bad = await pg.evaluate("[...document.querySelectorAll('#instagram img')].filter(i=>!i.complete||i.naturalWidth===0).length")
        ok('rail images load once scrolled into view', bad==0, f'{bad} unloaded')
        # --- store video
        v = await pg.evaluate("(()=>{const v=document.querySelector('#store video');return {controls:v.controls,preload:v.preload,hasSrc:!!v.querySelector('source')}})()"); ok('store video has controls, lazy preload', v['controls'] and v['preload']=='none' and v['hasSrc'], str(v))
        # --- newsletter
        await pg.locator('#news-email').scroll_into_view_if_needed(); await pg.get_by_role('button',name='Join the list').click()
        ok('empty email -> inline error + focus', 'Enter an email' in await pg.locator('#news-error').inner_text() and await pg.evaluate("document.activeElement.id")=='news-email')
        await pg.fill('#news-email','nope'); await pg.get_by_role('button',name='Join the list').click(); ok('invalid email rejected', 'Enter an email' in await pg.locator('#news-error').inner_text())
        await pg.fill('#news-email','test@example.com'); await pg.get_by_role('button',name='Join the list').click(); ok('valid email -> success', await pg.get_by_role('status').count()==1)
        bad = await pg.evaluate("[...document.querySelectorAll('a[target=_blank]')].filter(a=>!a.rel.includes('noopener')).length"); ok('external links rel=noopener', bad==0)
        await ctx.close()
        # --- reduced motion: no autoplay
        rctx = await b.new_context(viewport={'width':1440,'height':900}, reduced_motion='reduce'); r = await rctx.new_page(); await r.goto(U, wait_until='networkidle'); await r.wait_for_timeout(1200)
        ok('reduced motion: hero videos not playing', await r.evaluate("[...document.querySelectorAll('#hero video')].every(v=>v.paused)")); ok('reduced motion: offers Play video', await r.get_by_role('button',name='Play video').count()==1)
        ok('reduced motion: ticker static', await r.evaluate("getComputedStyle(document.querySelector('.marquee')).animationName")=='none'); await rctx.close()
        # --- mobile
        mctx = await b.new_context(viewport={'width':390,'height':844}, is_mobile=True, has_touch=True); m = await mctx.new_page(); await m.goto(U, wait_until='networkidle'); await m.wait_for_timeout(1500)
        ok('mobile: one hero video only', await m.locator('#hero video').count()==1)
        await m.get_by_role('button',name='Menu').click(); ok('mobile menu opens', await m.locator('#mobile-menu').count()==1)
        await m.locator('#mobile-menu a', has_text='Store').click(); await m.wait_for_timeout(700); ok('mobile menu closes after link', await m.locator('#mobile-menu').count()==0)
        await m.goto(U, wait_until='networkidle')
        ov = await m.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth"); ok('mobile: no horizontal overflow', ov==0, str(ov))
        await mctx.close(); await b.close()
        ok('no console errors/warnings', not errs, str(errs))
try: asyncio.run(main())
finally: srv.terminate()
for r in R: print(*r)
print('FAILS:', sum(1 for r in R if r[0]=='FAIL'), 'of', len(R))

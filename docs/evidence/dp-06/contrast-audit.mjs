import { chromium, firefox, webkit } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'

for (const engine of [chromium, firefox, webkit]) {
  if (process.argv[2] && process.argv[2] !== engine.name()) continue
  let browser
  try {
    browser = await engine.launch()
    console.log(engine.name(), browser.version())
    for (const locale of ['pt', 'en']) {
      for (const state of ['menu', 'contact']) {
        const context = await browser.newContext({viewport:{width:375,height:812}, reducedMotion:'reduce', colorScheme:'dark'})
        const page = await context.newPage()
        await page.addInitScript(locale => {
          localStorage.setItem('portfolio-language', locale)
          localStorage.setItem('portfolio-theme', 'dark')
        },locale)
        await page.goto('http://127.0.0.1:5173')
        await page.locator('h1').waitFor()
        await page.evaluate(() => document.fonts.ready)
        if (state === 'menu') {
          await page.locator('[aria-controls="mobile-navigation"]').focus()
          await page.keyboard.press('Enter')
          await page.keyboard.press('Tab')
        } else {
          await page.locator('[aria-labelledby="hero-title"] button').first().focus()
          await page.keyboard.press('Enter')
        }
        let builder = new AxeBuilder({page}).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        if (state === 'contact') builder = builder.include('[role="dialog"]')
        const audit = await builder.analyze()
        const nodes = audit.incomplete.find(rule => rule.id === 'color-contrast')?.nodes ?? []
        const samples = await Promise.all(nodes.map(async node => {
          const locator = page.locator(node.target[0])
          const item = await locator.evaluate(el => {
            const context = []
            for (let parent = el; parent; parent = parent.parentElement) {
              const s = getComputedStyle(parent)
              const pseudo = ['::before','::after'].map(p => getComputedStyle(parent,p)).filter(s => !['none','normal'].includes(s.content)).map(s => [s.backgroundColor,s.backgroundImage,s.opacity])
              context.push({tag:parent.localName, bg:s.backgroundColor, image:s.backgroundImage.replace(/url\([^)]*\)/g,'url(omitted)'), opacity:s.opacity, filter:s.filter, backdrop:s.backdropFilter, blend:s.mixBlendMode, pseudo})
            }
            const {x,y,width,height} = el.getBoundingClientRect()
            const s = getComputedStyle(el)
            return {tag:el.localName, topNav:el.closest('header') !== null, hero:el.closest('[aria-labelledby="hero-title"]') !== null, modal:el.closest('[role="dialog"]') !== null,
              color:s.color, weight:s.fontWeight, size:s.fontSize, box:[x,y,width,height], context}
          })
          const reason = node.any.map(x=>({
            missing: x.data?.missingData,
            message: x.message?.split(/ because /)[1]?.split(/[(:]/)[0],
          }))
          const identified = await locator.evaluate(el => ({
            section: el.closest('section')?.id,
            index: el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : -1,
            desc: el.id === 'contact-modal-description',
            track: el.closest('[data-mobile-selection-track]') !== null,
          }))
          return { locator, item, reason, identified }
        }))
        if (state === 'menu') await page.keyboard.press('Escape')

        for (const [i, { locator, item, reason, identified }] of samples.entries()) {
          const metadata = { locale, state, i, reason, identified, ...item }
          // Extra nodes may contain differently colored text runs. A single foreground
          // would give a misleading pixel ratio, so report them for separate review.
          if (!identified.desc && !(identified.section === 'certifications' && identified.track && item.tag === 'button')) {
            console.log(JSON.stringify({ ...metadata, measurement: 'NEEDS MANUAL REVIEW' }))
            continue
          }
          if (state === 'menu') {
            await locator.evaluate(el => el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' }))
          }
          const area = await locator.evaluate(el => {
            const range = document.createRange()
            range.selectNodeContents(el)
            const r = range.getBoundingClientRect()
            return {x:Math.max(0,Math.ceil(r.left)), y:Math.max(0,Math.ceil(r.top)),
              right:Math.min(innerWidth,Math.floor(r.right)), bottom:Math.min(innerHeight,Math.floor(r.bottom))}
          })
          const clip = {x:area.x,y:area.y,width:area.right-area.x,height:area.bottom-area.y}
          const style = await locator.evaluate(el => {
            const old=el.getAttribute('style')
            el.style.setProperty('transition','none','important')
            el.style.setProperty('color','transparent','important')
            return old
          })
          const png = await page.screenshot({clip, scale:'css'})
          await locator.evaluate((el,style) => style === null ? el.removeAttribute('style') : el.setAttribute('style',style),style)
          const pixels = await page.evaluate(async ({png,color}) => {
            const l = c => c.map(x => x / 255).map(x => x <= .04045 ? x/12.92 : ((x+.055)/1.055)**2.4)
              .reduce((sum,x,i) => sum + x*[.2126,.7152,.0722][i],0)
            const fg = l(color.match(/\d+/g).map(Number))
            const img = new Image()
            img.src = 'data:image/png;base64,'+png
            await img.decode()
            const canvas=document.createElement('canvas')
            canvas.width=img.width
            canvas.height=img.height
            const ctx=canvas.getContext('2d')
            ctx.drawImage(img,0,0)
            const data=ctx.getImageData(0,0,img.width,img.height).data
            const colors={}
            let min=Infinity
            for(let i=0;i<data.length;i+=4){
              const rgb=Array.from(data.slice(i,i+3))
              const key=rgb.join(',')
              colors[key]=(colors[key]??0)+1
              const bg=l(rgb)
              min=Math.min(min,(Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05))
            }
            return {total:data.length/4, min, distinct:Object.keys(colors).length,
              mostCommon:Object.entries(colors).sort((a,b)=>b[1]-a[1]).slice(0,5)}
          },{png:png.toString('base64'),color:item.color})
          console.log(JSON.stringify({ ...metadata, pixels }))
        }
        await context.close()
      }
    }
  } catch(e) { console.error(engine.name(), String(e).split('\n').slice(0,8).join('\n')); process.exitCode=1 }
  finally { await browser?.close() }
}

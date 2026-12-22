import {chromium} from 'playwright'
import {mkdir} from 'node:fs/promises'
const out=new URL('../../output/omniflow/starter/ui-ios/',import.meta.url)
await mkdir(out,{recursive:true})
const browser=await chromium.launch({executablePath:chromium.executablePath()})
try {
  const page=await browser.newPage({viewport:{width:1920,height:1080}})
  await page.goto(new URL('ui-ios.html',import.meta.url).href)
  const links=await page.locator('nav a').evaluateAll(nodes=>nodes.map(node=>node.hash.slice(1)))
  for(const [i,id] of links.entries()){
    await page.locator('nav a').nth(i).click()
    await page.waitForSelector('body[data-slide="'+id+'"]')
    await page.evaluate(async()=>{
      await document.fonts.ready
      await Promise.all([...document.images].map(image=>image.decode()))
      if(document.body.scrollHeight>1080 || document.body.scrollWidth>1920) throw Error('Layout overflow')
    })
    await page.mouse.move(0,0)
    await page.screenshot({path:new URL('0'+(i+1)+'-'+id+'.png',out).pathname})
  }
} finally {await browser.close()}

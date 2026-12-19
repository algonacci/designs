import { chromium } from 'playwright';
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
const out = fileURLToPath(new URL('../../output/megalogic/tur-berempat/', import.meta.url));
const feed = join(out, 'feed');
await mkdir(feed,{recursive:true});
const browser=await chromium.launch({channel:'chromium',executablePath:process.env.CHROME_PATH || chromium.executablePath()});
try {
  const page = await browser.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:1});
  page.on('pageerror',e=>{throw e});
  await page.goto(new URL('index.html',import.meta.url).href);
  await page.evaluate(async()=>{
    await document.fonts.ready;
    await Promise.all(Array.from(document.images,i=>i.decode()));
    if(Array.from(document.fonts).some(f=>f.status!=='loaded'))throw Error('Missing fonts');
  });
  const frames = await page.locator('article').all();
  const images = [];
  for(const [i,frame] of frames.entries()){
    const metrics = await frame.evaluate(a=>{
      const root=a.getBoundingClientRect();
      const check=el=>{
        const rect=el.getBoundingClientRect();
        return [rect.left-root.left,rect.top-root.top,rect.right-root.left,rect.bottom-root.top].map(Math.round);
      };
      const range=document.createRange();
      const errors=[];
      for(const el of a.querySelectorAll('*'))for(const node of el.childNodes){
        if(node.nodeType!==3||!node.textContent.trim())continue;
        range.selectNodeContents(node);
        const [x,y,r,b]=check(range);
        if(x<68||y<68||r>1012||b>1282)errors.push([node.textContent,x,y,r,b]);
      }
      const footerTop=check(a.querySelector('footer'))[1];
      for(const el of a.querySelectorAll('p,.list,.ticket,.cta')){
        if(check(el)[3]>footerTop-35)errors.push(['footer',el.className]);
      }
      return [errors,[...a.children].map(el=>[el.className||el.localName,...check(el)])];
    });
    console.log(i+1,JSON.stringify(metrics));
    const jpg=await frame.screenshot({type:'jpeg',quality:92,path:join(feed,'0'+(i+1)+'.jpg')});
    const {width,height}=await sharp(jpg).metadata();
    if(width!==1080||height!==1350||metrics[0].length)process.exitCode=1;
    images.push({input:await sharp(jpg).resize(340).toBuffer(),left:12+(i%3)*352+(i>=3?176:0),top:12+Math.floor(i/3)*437});
  }
  await sharp({create:{width:1068,height:886,channels:3,background:'#c6bfc1'}}).composite(images).jpeg({quality:95}).toFile(join(out,'preview.jpg'));
}finally{await browser.close()}

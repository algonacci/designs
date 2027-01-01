import {chromium} from 'playwright';
import sharp from 'sharp';
import {mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

const output = new URL('../../output/megalogic/telepon-ganda/',import.meta.url);
await mkdir(output,{recursive:true});
const dest = file => fileURLToPath(new URL(file,output));
const browser = await chromium.launch({executablePath:process.env.CHROME_PATH || chromium.executablePath()});
try {
  const page = await browser.newPage({viewport:{width:1080,height:1350}});
  await page.goto(new URL('index.html',import.meta.url).href);
  const boxes = await page.evaluate(async()=>{
    await document.fonts.ready;
    if([...document.fonts].some(font=>font.status!=='loaded')) throw Error('Font gagal dimuat');
    await Promise.all([...document.images].map(image=>image.decode()));
    return [...document.querySelectorAll("header,h1 span,footer")].map(el=>{
      const range = document.createRange();
      range.selectNodeContents(el);
      const {left,top,right,bottom} = range.getBoundingClientRect();
      return [left,top,right,bottom].map(Math.round);
    });
  });
  console.log(boxes);
  const shot = await page.screenshot({type:'jpeg', quality:92, path:dest('megalogic-telepon-ganda.jpg')});
  const {width,height}=await sharp(shot).metadata();
  console.log(width,height,shot.length);
  await sharp(shot).resize(540).jpeg({quality:95}).toFile(dest('preview.jpg'));
  if(width!==1080||height!==1350||boxes.some(([l,t,r,b])=>l<68||t<68||r>1012||b>1282)||boxes[2][3]>460) throw Error('Periksa area aman');
}finally{await browser.close()}

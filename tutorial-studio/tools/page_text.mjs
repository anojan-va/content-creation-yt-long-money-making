// Dump a page's visible text and image URLs (to find exact quotes for page_capture.mjs --find).  node tools/page_text.mjs <url>
import { createRequire } from 'module'; const require=createRequire(import.meta.url);
const pw=require('playwright');
const b=await pw.chromium.launch({executablePath:process.env.CHROME_PATH});
const p=await b.newPage(); await p.goto(process.argv[2],{waitUntil:'domcontentloaded',timeout:60000}); await p.waitForTimeout(3000);
console.log((await p.innerText('body')).slice(0, +(process.env.MAX || 9000))); 
const imgs=await p.$$eval('img,video source,video',e=>e.map(x=>x.src||x.currentSrc).filter(Boolean)); console.log('IMGS',imgs.slice(0,40).join('\n'));
await b.close();

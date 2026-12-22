// node portadas.js -> freelance/plataformas/portadas/<gig>-<lang>-<plataforma>.jpg
const puppeteer=require('puppeteer-core'),path=require('path'),url=require('url');
const SRC=url.pathToFileURL(path.resolve(__dirname,'../docs/portafolio/portadas.html')).href,OUT='C:/Users/ASUS/freelance/plataformas/portadas';
(async()=>{const b=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});const p=await b.newPage();
for(const [pf,w,h] of [['fiverr',1280,769],['upwork',1000,750],['og',1200,630]])for(const g of ['agenda','pedidos','sistema'])for(const l of ['en','es']){
 if(pf==='og'&&(g!=='sistema'||l!=='es'))continue;
 await p.setViewport({width:w,height:h,deviceScaleFactor:pf==='og'?1:1.5});await p.goto(SRC+`?g=${g}&l=${l}`,{waitUntil:'networkidle0'});await p.evaluate(()=>document.fonts.ready);
 const f=pf==='og'?path.resolve(__dirname,'../docs/portafolio/img/og.jpg'):`${OUT}/${g}-${l}-${pf}.jpg`;await p.screenshot({path:f,type:'jpeg',quality:90});console.log(path.basename(f))}
await b.close()})();

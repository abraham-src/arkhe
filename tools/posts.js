const P=require('puppeteer-core'),path=require('path');(async()=>{const b=await P.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});const g=await b.newPage();await g.setViewport({width:1100,height:1400});
await g.goto(require('url').pathToFileURL(path.resolve(__dirname,'../posts.html')).href,{waitUntil:'networkidle0'});await g.evaluate(()=>document.fonts.ready);
const ids=await g.$$eval('.p',e=>e.map(x=>x.id));for(const id of ids)await (await g.$('#'+id)).screenshot({path:path.resolve(__dirname,`../posts/${id}.png`)});await b.close()})()

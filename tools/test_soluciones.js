// Prueba cada solución: errores de consola + interacción + capturas para el portafolio.
// node test_soluciones.js [es|en]
const puppeteer=require('puppeteer-core'),path=require('path'),url=require('url');
const L=process.argv[2]||'es',DOCS=path.resolve(__dirname,'../docs'),OUT=path.join(DOCS,'portafolio/img');
const K=['restaurante','gimnasio','clinica','belleza','automotriz','inmobiliaria','retail','servicios'];
const sx=L==='en'?'-en':'';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--hide-scrollbars']});
 for(const k of K){const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.setViewport({width:1440,height:900});await p.goto(url.pathToFileURL(path.join(DOCS,'soluciones',k,'index.html')).href+'?lang='+L,{waitUntil:'networkidle0'});
  await p.evaluate(()=>{document.querySelectorAll('.rv').forEach(e=>e.classList.add('in'));document.querySelectorAll('.fx i,.orb:before').forEach(e=>e.style.animation='none')});await wait(500);
  await p.screenshot({path:path.join(OUT,`sol-${k}-hero${sx}.jpg`),type:'jpeg',quality:85});
  // interacción en la vista de cliente
  await p.evaluate(k=>{const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
   if(k==='restaurante'){qa('[data-p]')[2].click();qa('[data-p]')[4].click();qa('[data-p]')[5].click()}
   if(k==='clinica'||k==='belleza'){qa('[data-s]')[1].click();const h=qa('[data-h]').filter(e=>e.dataset.h);h[2].click()}
   if(k==='retail'){qa('[data-a]')[0].click();qa('[data-a]')[3].click()}
  },k);await wait(300);
  const sys=await p.$('#sys .sys');await sys.scrollIntoView();await wait(300);await sys.screenshot({path:path.join(OUT,`sol-${k}-c${sx}.jpg`),type:'jpeg',quality:85});
  // completar la acción y ver el panel
  await p.evaluate(k=>{const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
   if(k==='restaurante')q('#send').click();
   if(k==='clinica'||k==='belleza')q('#bk').click();
   if(k==='gimnasio')q('#act').click();
   if(k==='automotriz')q('#apr').click();
   if(k==='retail')q('#pay').click();
   if(k==='servicios')q('#snd').click();
   if(k==='inmobiliaria'){qa('[data-k]')[1].click();q('#vk').click()}
   const t=qa('.tabs button');t[1].click()},k);await wait(400);
  const sys2=await p.$('#sys .sys');await sys2.screenshot({path:path.join(OUT,`sol-${k}-p${sx}.jpg`),type:'jpeg',quality:85});
  await p.setViewport({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true});await p.evaluate(()=>scrollTo(0,0));await wait(400);
  await p.screenshot({path:path.join(OUT,`sol-${k}-m${sx}.jpg`),type:'jpeg',quality:85});
  console.log(k,errs.length?'ERRORES: '+errs.join(' | '):'ok');await p.close()}
 await b.close()})();

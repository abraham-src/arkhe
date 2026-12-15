// Motor común de reels Arkhé. Configurar antes: window.CFG={dur, curt:[inicio,fin]|null, cuts:[...], label:'texto fijo'|null}
(function(){
const C=window.CFG;window.DUR=C.dur;
const cl=v=>Math.max(0,Math.min(1,v)),eo=v=>1-Math.pow(1-cl(v),4),io=v=>{v=cl(v);return v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2};
const inv=document.getElementById('inv'),hd=document.getElementById('hd'),num=document.getElementById('num'),pg=document.getElementById('pg');
const total=C.cuts.length+1,endAt=C.cuts[C.cuts.length-1];
window.__seek=t=>{
 let light=false;
 if(C.curt){const[a,b]=C.curt,up=io((t-a)/.45),down=io((t-b+.2)/.45);inv.style.clipPath=`inset(${(1-up)*100}% 0 ${down*100}% 0)`;light=t>=a+.2&&t<b}
 hd.style.color=light?'#0f1f1b':'#f4f2ee';
 const idx=C.cuts.filter(c=>t>=c).length;
 num.textContent=C.label||String(Math.min(idx+1,total)).padStart(2,'0')+' / '+String(total).padStart(2,'0');
 hd.style.opacity=t>endAt-.2?cl((endAt+.3-t)/.4):1;
 pg.style.transform=`scaleX(${t/C.dur})`;
 document.querySelectorAll('.sc').forEach(s=>{const a=+s.dataset.in,b=+s.dataset.out,on=t>=a&&t<b;s.style.visibility=on?'visible':'hidden';if(!on)return;
  s.querySelectorAll('[data-d]').forEach(e=>{const l=t-a-e.dataset.d,p=eo(l/.7),q=b<C.dur?cl((b-t)/.18):1;
   if(e.dataset.fx==='mk'){const k=eo(l/.9);e.style.opacity=Math.min(cl(l/.15),q);e.style.transform=`scale(${.86+.14*k})`;e.style.clipPath=`inset(${(1-k)*100}% 0 0 0)`;return}
   e.style.opacity=Math.min(cl(l/.3),q);e.style.transform=`translateY(${(1-p)*44}px)`;e.style.filter=`blur(${(1-p)*6}px)`})})};
if(!window.__recording){const s=performance.now();(function f(){__seek((performance.now()-s)/1000%C.dur);requestAnimationFrame(f)})()}
})();

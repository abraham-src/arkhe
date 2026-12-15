// Música original sintetizada (sin derechos de terceros). Uso: node musica.js salida.wav duracion corte1,corte2,... final
const fs=require('fs');const [out,D,cs,fin]=process.argv.slice(2);const SR=44100,dur=+D,n=Math.round(SR*dur),cuts=cs.split(',').map(Number),end=+fin;
const L=new Float32Array(n),R=new Float32Array(n),B=.6875,TAU=Math.PI*2;const hz=m=>440*Math.pow(2,(m-69)/12);let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/1073741823.5-1};
const add=(t,len,fn,pan=0)=>{const s=Math.round(t*SR),e=Math.min(n,s+Math.round(len*SR));const l=Math.cos((pan+1)*Math.PI/4),r=Math.sin((pan+1)*Math.PI/4);for(let i=Math.max(0,s);i<e;i++){const v=fn((i-s)/SR);L[i]+=v*l;R[i]+=v*r}};
// re menor: Dm  Bb  F  C (4 tiempos cada uno)
const ch=[[38,62,65,69],[34,58,62,65],[41,60,65,69],[36,60,64,67]];
for(let b=0,c=0;b*B<end;b+=4,c++){const t=b*B,[ba,...ns]=ch[c%4],len=4*B;
 ns.forEach((m,j)=>[-.06,.06].forEach((det,k)=>add(t,len+.5,u=>{const f=hz(m+det),a=Math.min(1,u/.35)*Math.min(1,Math.max(0,(len+.5-u)/.5));let v=0;for(let h=1;h<6;h++)v+=Math.sin(TAU*f*h*u+j+k)/(h*h);return v*a*.032},k?.6:-.6)));
 if(t>=5.5-.01)for(let q=0;q<4;q++)add(t+q*B,B*.95,u=>Math.sin(TAU*hz(ba)*u)*Math.min(1,u/.01)*Math.exp(-u*2.2)*.26+Math.sin(TAU*hz(ba+12)*u)*Math.exp(-u*5)*.07);
 if(t>=2.7)for(let q=0;q<16;q++){const m=ns[[0,1,2,1][q%4]]+12+(q%8===6?12:0);add(t+q*B/4,.5,u=>{const f=hz(m);return(Math.sin(TAU*f*u)+.35*Math.sin(TAU*2*f*u)*Math.exp(-u*9)+.12*Math.sin(TAU*3*f*u)*Math.exp(-u*16))*Math.exp(-u*8)*Math.min(1,u/.004)*.055},q%2?.45:-.45)}}
for(let t=5.5;t<end-.01;t+=B){add(t,.4,u=>Math.sin(TAU*(46*u+ 9*(1-Math.exp(-u*28))))*Math.exp(-u*8)*.5);add(t+B/2,.06,()=>0);let p=0;add(t+B/2,.07,u=>{const w=rnd(),h=w-p;p=w;return h*Math.exp(-u*70)*.07},.2)}
for(let t=8.25+B;t<end-.01;t+=2*B){let lp=0;add(t,.25,u=>{lp+=.35*(rnd()-lp);return(lp*.4+Math.sin(TAU*190*u)*.15)*Math.exp(-u*18)*.5},-.1)}
// impacto y barrido en cada corte
cuts.forEach((c,i)=>{const big=i===2||c===end;let lp=0;add(c,2.2,u=>Math.sin(TAU*(34*u+14*(1-Math.exp(-u*12))))*Math.exp(-u*(big?1.8:3.5))*(big?.6:.34));
 if(c>0){let q=0;const w=big?1.1:.5;add(c-w,w,u=>{const p=u/w;q+=(.02+.3*p*p)*(rnd()-q);return q*p*p*(big?.42:.22)})}});
// acorde final de campana
[62,69,74,77,81].forEach((m,j)=>add(end+j*.05,dur-end,u=>(Math.sin(TAU*hz(m)*u)+.4*Math.sin(TAU*hz(m)*2.01*u)*Math.exp(-u*3))*Math.exp(-u*1.1)*Math.min(1,u/.005)*.085,(j-2)*.3));
[38,45,50].forEach(m=>add(end,dur-end,u=>Math.sin(TAU*hz(m)*u)*Math.exp(-u*.7)*.13));
// eco/reverberación sencilla
for(const [A,ds] of [[L,[.0297,.0371,.0411,.0437]],[R,[.0311,.0353,.0427,.0451]]]){const dry=A.slice(),wet=new Float32Array(n);ds.forEach(d=>{const k=Math.round(d*SR*1.7),bf=new Float32Array(n);for(let i=0;i<n;i++){bf[i]=dry[i]+(i>=k?bf[i-k]*.78:0);wet[i]+=bf[i]*.25}});for(let i=0;i<n;i++)A[i]=dry[i]+wet[i]*.16}
let pk=0;for(let i=0;i<n;i++){const t=i/SR,f=Math.min(1,t/.02)*Math.min(1,(dur-t)/.9);L[i]=Math.tanh(L[i]*f*1.25);R[i]=Math.tanh(R[i]*f*1.25);pk=Math.max(pk,Math.abs(L[i]),Math.abs(R[i]))}
const bu=Buffer.alloc(44+n*4);bu.write('RIFF',0);bu.writeUInt32LE(36+n*4,4);bu.write('WAVEfmt ',8);bu.writeUInt32LE(16,16);bu.writeUInt16LE(1,20);bu.writeUInt16LE(2,22);bu.writeUInt32LE(SR,24);bu.writeUInt32LE(SR*4,28);bu.writeUInt16LE(4,32);bu.writeUInt16LE(16,34);bu.write('data',36);bu.writeUInt32LE(n*4,40);
for(let i=0;i<n;i++){bu.writeInt16LE(Math.round(L[i]/pk*30000),44+i*4);bu.writeInt16LE(Math.round(R[i]/pk*30000),46+i*4)}fs.writeFileSync(out,bu);console.log('wav ok',dur,'s');

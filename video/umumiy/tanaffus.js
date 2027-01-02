// Ёзув овоз билан бир вақтда бўлиши учун танаффус қўшади: dars-NN/tezlik.json даги "qosh" ("гап:бўлак", "гап:e" — охири, "гап:b" — саҳна боши). Аввал montaj.py, кейин: node tanaffus.js ../dars-03 (сўнг montaj.py ни қайта)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');const D=path.resolve(process.argv[2]),F=D+'/tezlik.json';
const EV=JSON.parse(fs.readFileSync(D+'/chiqish/vaqt.json')),TZ=JSON.parse(fs.readFileSync(F));
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ХАТО',e.message));await p.goto('file://'+D+'/dars.html');
await p.evaluate(()=>Promise.all([...document.fonts].map(f=>f.load())));await p.evaluate(e=>init(e),EV);
const R=await p.evaluate(()=>{const K=[];for(const s of SC){frame(s.a+.02);if(!s.C)continue;
 const B=[];s.v.forEach((e,n)=>{const i=EV.indexOf(e);if(!n)B.push({T:e.st,k:i+':b',b:1});if(e.c)[...e.t.matchAll(/[а-яё]/i.test(e.t)?/[.?!]»?\s+(?=[«А-ЯЁЎҚҒҲ])/g:/(،| –) (?=\S)/g)].forEach((m,x)=>B.push({T:e.st+e.c[m.index+m[0].length]-.05,k:i+':'+x}));B.push({T:e.e-.02,k:i+':e',e:1,y:/^[^а-яё]*: /i.test(s.v[n+1]?.t||'')?.4:1.2,oxir:n===s.v.length-1})});
 const N=s.C.map(x=>({t:x.t,L:x.L,A:x.A,Z:x.Z,p:x.p,g:x.bosh===0?0:1+B.slice(1).filter(q=>q.T<x.t).length}));let sh=0;const J=B.map(()=>0);
 B.forEach((q,k)=>{const M=N.filter(x=>x.g<=k).map(x=>({...x,t:x.t+J.slice(0,x.g).reduce((a,b)=>a+b,0)}));navbat(M);const T=q.T+sh;let z=0;
  for(const x of M){const t=x.p?(q.oxir?-1.1:q.e?q.y:99):q.oxir?-1.1:x.L>.9&&!q.b?Math.max(.15,x.t+x.L+.1-T):.15;z=Math.max(z,x.f-T-t)}
  if(z>.12){J[k]=Math.round(z*100)/100;sh+=J[k]}});
 B.forEach((q,k)=>{if(J[k])K.push([q.k,J[k]])})}return K});
const q={...(TZ.qosh||{})};let J=0;for(const[k,x]of R){q[k]=Math.round(((q[k]||0)+x)*100)/100;J+=x}
TZ.qosh=q;fs.writeFileSync(F,JSON.stringify(TZ));console.log('қўшилган танаффус',J.toFixed(1),'с, жами',Object.values(q).reduce((a,b)=>a+b,0).toFixed(1),'с,',Object.keys(q).length,'жой');await b.close()})()

// Қўл ёзиб улгурмайдиган жойларда гаплар орасига танаффус қўшади: dars-NN/tezlik.json даги "qosh". Аввал montaj.py, кейин: node tanaffus.js ../dars-03 (сўнг montaj.py ни қайта)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');const D=path.resolve(process.argv[2]),F=D+'/tezlik.json';
const EV=JSON.parse(fs.readFileSync(D+'/chiqish/vaqt.json')),TZ=JSON.parse(fs.readFileSync(F));
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ХАТО',e.message));await p.goto('file://'+D+'/dars.html');
await p.evaluate(()=>Promise.all([...document.fonts].map(f=>f.load())));await p.evaluate(e=>init(e),EV);
const R=await p.evaluate(T=>{const o=[];let L=null;for(let t=.02;t<T;t+=.3){frame(t);if(cur===L)continue;L=cur;o.push({f:cur.f,a:cur.a,b:cur.b,q:cur.q.map(i=>[i.t_,i.t1-i.t0,i.y_])})}return o},EV[EV.length-1].e);
// чоклар: гап ичидаги жумла охирлари (sekin.py даги каби) ва ёзув охири
const CH=[];EV.forEach((e,i)=>{if(e.k==='U'&&e.c)[...e.t.matchAll(/[.?!]»?\s+(?=[«А-ЯЁЎҚҒҲ])/g)].forEach((m,n)=>CH.push([e.st+e.c[m.index+m[0].length]-.05,i+':'+n]));CH.push([e.e-.02,i+':e'])});
const q={...(TZ.qosh||{})};let J=0;
for(const s of R){const B=CH.filter(x=>x[0]>s.a+.05&&x[0]<s.b+.03);let sh=0,c=-9,k=0;const bo=(t,oxir)=>{const z=c-(t+sh)+(oxir?1.1:-.8);if(z>.05){const x=Math.round(z*100)/100;sh+=x;J+=x;q[B[k][1]]=Math.round(((q[B[k][1]]||0)+x)*100)/100}};
 for(const [t,L,y] of s.q){while(k<B.length&&B[k][0]<t){bo(B[k][0],k===B.length-1);k++}c=Math.max(t+sh,c+y)+L}
 while(k<B.length){bo(B[k][0],k===B.length-1);k++}}
TZ.qosh=q;fs.writeFileSync(F,JSON.stringify(TZ));console.log('қўшилган танаффус',J.toFixed(1),'с, жами',Object.values(q).reduce((a,b)=>a+b,0).toFixed(1),'с,',Object.keys(q).length,'жой');await b.close()})()

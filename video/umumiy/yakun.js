// Видео охиридаги логотипли кадр (5 сония, овозсиз): node yakun.js <дарс папкаси> — chiqish/kadr.txt охирига қўшади. video.sh ўзи чақиради
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');const D=path.resolve(process.argv[2]),X=D+'/chiqish',SEK=5,N=15,FPS=25;
const LG='data:image/png;base64,'+fs.readFileSync(__dirname+'/logo/toliq-shaffof.png').toString('base64');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+D+'/dars.html');await p.evaluate(()=>Promise.all([...document.fonts].map(f=>f.load())));
 const EV=JSON.parse(fs.readFileSync(X+'/vaqt.json'));await p.evaluate(e=>{init(e);frame(e[e.length-1].e-.01)},EV);
 await p.evaluate(g=>{const d=document.createElement('div');d.id='yk';d.style.cssText='position:absolute;inset:0;opacity:0;background:#f0ede1;text-align:center;z-index:99';d.append(document.getElementById('bg').cloneNode(true));
  d.insertAdjacentHTML('beforeend',`<img src="${g}" style="position:absolute;left:150px;top:420px;width:780px;height:780px"><div style="position:absolute;left:0;right:0;top:1262px;font:700 84px/1.2 NSf;color:#0f4a3c">Мифтоҳул баён</div><div style="position:absolute;left:0;right:0;top:1376px;font:400 46px/1.3 NS;color:#785038">Араб тили дарслари</div>`);document.body.append(d)},LG);
 await p.evaluate(()=>document.querySelector('#yk img').decode());
 const L=fs.readFileSync(X+'/kadr.txt','utf8').trimEnd().split('\n').filter(l=>!/yakun/.test(l));if(!/^duration/.test(L[L.length-1]))L.pop();
 for(let i=1;i<=N;i++){await p.evaluate(o=>{document.getElementById('yk').style.opacity=o},1-(1-i/N)**2);const f=`kadr/yakun${String(i).padStart(2,'0')}.jpg`;await p.screenshot({path:X+'/'+f,type:'jpeg',quality:92});L.push(`file '${f}'`,`duration ${i<N?1/FPS:SEK-(N-1)/FPS}`)}
 L.push(`file 'kadr/yakun${N}.jpg'`);fs.writeFileSync(X+'/kadr.txt',L.join('\n')+'\n');await b.close()})();

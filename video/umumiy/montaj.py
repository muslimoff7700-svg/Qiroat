# Бўлакларни битта овозга йиғади ва ҳар ҳарфнинг вақтини чиқаради (chiqish/ovoz.raw, chiqish/vaqt.json). DARS=dars-01 python3 montaj.py
import json,subprocess,array,base64,math
from concurrent.futures import ThreadPoolExecutor
from ovoz_uz import S,ZB,fn,P,say
SR=44100;FPS=25
import os,re
B=json.load(open(P+'tanlov.json'));os.makedirs(P+'chiqish',exist_ok=True);Z=ZB
from sekin import sekin,qosh
TZ=json.load(open(P+'tezlik.json')) if os.path.exists(P+'tezlik.json') else None;QS=(TZ or {}).get('qosh',{})
def wt(t,al):
    # экрандаги матннинг ҳар ҳарфи учун вақт: сўзма-сўз мослаш (ўқитилган матн охири бошқача ёзилган)
    a=''.join(al['characters']);c=al['character_start_times_seconds'];src=[(m.start(),m.end()) for m in re.finditer(r'\S+',a)];dst=[(m.start(),m.end()) for m in re.finditer(r'\S+',t)]
    assert len(src)==len(dst),(a,t);o=[0]*len(t)
    for (p,q),(x,y) in zip(src,dst):
        for i in range(x,y): o[i]=c[min(q-1,p+(i-x)*(q-p)//(y-x))]
        if y<len(t): o[y]=c[q-1]
    return o
def cut(b,af):
    r=subprocess.run(["ffmpeg","-v","error","-i","pipe:0","-af",af+f",aresample={SR}","-ac","1","-f","s16le","pipe:1"],input=b,capture_output=True,check=True).stdout
    a=array.array('h',r);W=441;loud=[i for i in range(0,len(a)-W,W) if max(map(abs,a[i:i+W]))>250]
    i0=max(0,loud[0]-int(.05*SR));i1=min(len(a),loud[-1]+int(.3*SR));z=a[i0:i1];n=int(.18*SR)   # охири кесилмасин, секин сўнсин
    for i in range(n): z[-1-i]=int(z[-1-i]*i/n)
    return z,i0/SR
def loadA(j):
    out=array.array('h');c=[]
    for i,x in enumerate([j[1]] if j[1] in B else j[1].split('، ')):
        if i: c+=[len(out)/SR]*2;out.extend([0]*int(.5*SR))
        d=json.load(open(P+'ovoz/'+B[x]));z,o=cut(base64.b64decode(d['audio_base64']),"highpass=f=70,equalizer=f=3200:t=q:w=1:g=2.5,loudnorm=I=-16:TP=-1.5");b=len(out)/SR
        c+=[round(b+max(0,y-o),3) for y in wt(x,d['alignment'])];out.extend(z)
    assert len(c)==len(j[1]);return j,(out,c)
def load(j):
    if j[0]=='A': return loadA(j)
    d=json.load(open(fn(*j)));al=d['alignment'];t=j[1]
    r=subprocess.run(["ffmpeg","-v","error","-i","pipe:0","-af",f"loudnorm=I=-17:TP=-1.5,aresample={SR}","-ac","1","-f","s16le","pipe:1"],input=base64.b64decode(d['audio_base64']),capture_output=True,check=True).stdout
    a=array.array('h',r);W=441;loud=[i for i in range(0,len(a)-W,W) if max(map(abs,a[i:i+W]))>450]
    i0=max(0,loud[0]-int(.05*SR));i1=min(len(a),loud[-1]+int(.12*SR));c=al['character_start_times_seconds']
    ok=''.join(al['characters']).replace(' ','')==say(t).replace(' ','');c=c if say(t)==t else wt(t,al)
    a=a[i0:i1];c=[round(max(0,x-i0/SR),3) for x in c] if ok else None
    if TZ and c: a,c,F=sekin(a,c,t,SR,TZ['max'],TZ['gap'])
    return j,(a,c)
J={(k,t) for _,k,t,_ in S}
with ThreadPoolExecutor(4) as ex: C=dict(ex.map(load,J))
print('мос келмади',[t[:30] for (k,t),v in C.items() if v[1] is None])
ev=[];pcm=array.array('h')
for i,(s,k,t,p) in enumerate(S):
    if i+1==len(S): p=3
    elif S[i+1][0]!=s: p=max(p,1.3)
    if s in(1,Z) and i+1<len(S) and S[i+1][0]==s: p=.45 if s==1 else .7
    a,c=C[(k,t)]
    o=round(QS.get(f'{i}:b',0)*FPS)/FPS;pcm.extend([0]*round(o*SR))   # саҳна бошида сарлавҳа ёзилгунча
    if QS and c: a,c=qosh(a,c,t,SR,{int(x.split(':')[1]):y for x,y in QS.items() if x.startswith(f'{i}:') and x[-1] not in 'be'})
    p+=QS.get(f'{i}:e',0);d=len(a)/SR;mn=1.9 if k=='A' else 0;st=len(pcm)/SR;tot=round(max(d+p,mn)*FPS)/FPS
    ev.append(dict(s=s,k=k,t=t,st=round(st,3),d=round(d,3),e=round(st+tot,3),c=c,**({'o':o} if o else {})));pcm.extend(a);pcm.extend([0]*(round(tot*SR)-len(a)))
json.dump(ev,open(P+'chiqish/vaqt.json','w'),ensure_ascii=False)
def at(e,s): i=e['t'].index(s);return e['st']+(e['c'][i] if e['c'] else e['d']*i/len(e['t']))
def bell(t,f,v=.13,dur=1.1):
    a=int(t*SR)
    for i in range(int(dur*SR)):
        x=i/SR;y=sum(m*math.sin(2*math.pi*f*k*x)*math.exp(-x*(3.2+k*1.5)) for k,m in((1,1),(2.01,.4),(3.02,.18)))*min(1,x/.004)
        if a+i<len(pcm):pcm[a+i]=max(-32700,min(32700,int(pcm[a+i]+y*v*19660)))
# қўнғироқча товушлари: [бўлим, ўзбекча гап рақами, сўз, кечикиш, частота, баландлик, узунлик]
for s,n,w,o,f,v,d in (json.load(open(P+'jarang.json')) if os.path.exists(P+'jarang.json') else []):
    if any(e['s']==s for e in ev): bell(at([e for e in ev if e['s']==s and e['k']=='U'][n],w)+o,f,v,d)
open(P+'chiqish/ovoz.raw','wb').write(pcm.tobytes());print(len(ev),ev[-1]['e'])
for e in ev:
    if e['k']=='U': print(e['s'],round(len(e['t'])/e['d'],1),end='; ')

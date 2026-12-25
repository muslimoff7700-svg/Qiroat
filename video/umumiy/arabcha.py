# «Ж:» қаторларини Hanafi овозида ёзади (eleven_v4; фойдаланувчи танлаган «А» вариант). ovoz_ar.py нинг ўрнига, 2-дарсдан бошлаб.
# DARS=dars-02 python3 arabcha.py ["ибора|ибора"] — қавсдаги иборалар кўпроқ вариантда ёзилади. tanlov.json да бори қайта ёзилмайди (қайта ёздириш — ўша қаторни ўчириш).
# Рўйхат («،») ва савол-жавоб («؟ –») бўлакларга бўлиб ўқитилади: ҳар сўзнинг охирги ҳаракати тўлиқ чиқсин. Бошидаги «ال» — «أَل» (акс ҳолда «ит-тилмийзу»).
import os,sys,re,json,shutil
import warnings;warnings.filterwarnings('ignore')
import numpy as np,ovoz_ar as O,talaffuz as Z
from ovoz_uz import S as SC,P
from concurrent.futures import ThreadPoolExecutor,ProcessPoolExecutor
import parselmouth
def band(f,ms=.09):
  s=parselmouth.Sound(f+'.wav');I=s.to_intensity(time_step=.005);v=I.values[0];e=I.xs()[v>v.max()-20][-1];x=s.values[0];a=x[int((e-ms)*22050):int(e*22050)]
  P=np.abs(np.fft.rfft(a*np.hanning(len(a)),4096))**2;h=np.fft.rfftfreq(4096,1/22050);E=lambda l,u:10*np.log10(P[(h>l)&(h<u)].sum()+1e-15)
  return E(500,1100)-E(150,450)
N=json.load(open(P+'tanlov.json')) if os.path.exists(P+'tanlov.json') else {}
T=list(dict.fromkeys(t for _,k,t,_ in SC if k=='A' and t not in N and not all(x in N for x in t.split('، '))));BL=lambda t:re.split(r'، |(?<=؟) – ',t);U=list(dict.fromkeys(x for t in T for x in BL(t)))
def tay(u):   # ўқитиладиган матнлар
  b=u.replace('هَذَا','هَٰذَا')
  if 'اللهِ' in b: return ['عَبْدُ اللهِ.','عَبْدُ اللَّٰهِ.','عَبْدُ اللّٰهِي.','عَبْدُ ٱللَّٰهِ.','عَبْدُ اللَّاهِي.','عَبْدُ الله.','عَبْدُاللهِ.']
  if b.startswith('الْ') or b.startswith('الت'): b='اَ'+b[1:]
  f=O.full(b if b[-1] in '.؟' else b+'.').replace('يٌّ','يُّنْ')
  if 'الْمَدْرَسَةِ' in b: return [f,'فِي الْمَدْرَسَةِ.','فِي الْمَدْرَسَتِ.','فِلْمَدْرَسَتِي.']
  if 'الدَّرْسَ.' in b: return [f,'أَ'+f[2:],'أَتِّلْمِيذُ يَقْرَأُ الدَّرْسَا.','أَتِّلْمِيذُ يَقْرَأُ الدَّرْسَ.']
  return [f]+([f.replace('اَل','أَل',1)] if b[:2]=='اَ' else [])
def olch(a):
  (u,t,s),f=a;r=Z.olch(f);sn,al=Z.och(f)
  F=sn.to_formant_burg(time_step=.005,maximum_formant=5000);I=sn.to_intensity(time_step=.005);p=sn.to_pitch(time_step=.005,pitch_floor=60,pitch_ceiling=300)
  xs=np.array(I.xs());v=I.values[0];mx=v.max();e=xs[v>mx-26][-1];b=xs[v>mx-26][0]
  g=lambda x:(F.get_value_at_time(1,x),F.get_value_at_time(2,x))
  vo=[y for y in np.arange(b,e,.005) if p.get_value_at_time(y)>0];e0=e;e=vo[-1] if vo and e-vo[-1]<.15 else e
  nz=band(f)>-21   # бурун товушидан кейинги «у»: F1 ва F2 қўшилиб кетади, спектрдан ажратилади
  c=u.rstrip('.؟');k={'ُ':'u','َ':'a','ِ':'i','ا':'a'}.get(c[-1],'n');o=0
  if k!='n':   # охирги ҳаракатнинг ҳақиқий узунлиги, мс
    mis=0;y=e
    while y>b and mis<4:
      f1,f2=g(y);ok=f1==f1 and f2==f2 and {'u':f1<540 and (f2<1300 or (nz and f2>1900 and f1>320)),'i':f1<480 and f2>1750,'a':f1>430}[k] and I.get_value(y)>mx-26 and p.get_value_at_time(y)>0
      mis=0 if ok else mis+1;o+=5*ok;y-=.005
  else:   # танвин: охирида «н» (паст F1, унлидан сустроқ, овозли) ва ундан олдин унли
    y=e
    while y>b:
      f1,f2=g(y);w=I.get_value(y)
      if f1==f1 and f1>=340 and w>mx-9: break
      o+=5*(p.get_value_at_time(y)>0);y-=.005
  r['ox']=o
  h=[g(y) for y in np.arange(b+.015,b+.075,.005)];h=[z for z in h if z[0]==z[0]]
  r['bosh']=tuple(int(np.median(q)) for q in zip(*h)) if h else (0,0)
  j=r['jarima']-(2*max(0,-0))
  L=(80,190) if k!='n' else (60,170)
  j+=max(0,L[0]-o)/12+max(0,o-L[1])/40
  if u.startswith('ال'): j+=max(0,430-r['bosh'][0])/40+max(0,r['bosh'][1]-1850)/100
  if 'الله' in u:
    q=[y for y in np.arange(b,e,.005) if I.get_value(y)>mx-14 and (g(y)[0] or 0)>480 and y>b+.18]
    r['alloh']=(5*len(q),*(int(np.median([g(y)[n] for y in q])) if q else 0 for n in(0,1)));j=max(0,130-5*len(q))/15+max(0,r['alloh'][2]-1300)/60+max(0,80-o)/12+(3 if r['oxir']>0 else 0)
  j+=4*abs(np.log2(max(r['med'],1)/128)) if r['med'] else 9
  r['j']=round(float(j),2);return r
def me(a):
  try: return a,olch(a)
  except Exception as e: return a,None
def g0(j):
  u,t,s=j;r=O.gen('hanafi','eleven_v4',t,seed=s);return j,r and r[0][:-4]+'.json'
def g(j):
  try: return g0(j)
  except Exception as e: print('ХАТО',j,repr(e)[:150]);return j,None
K='character_start_times_seconds';E='character_end_times_seconds'
def qosh(q,tan=.45):   # савол ва жавоб: орасида tan с тўхташ, охирлари кесилмайди
  import base64,subprocess
  o=np.zeros(0,'<f4');C=[];A=[];B=[];R=44100
  for n,f in enumerate(q):
    d=json.load(open(f));al=d['alignment'];x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i","pipe:0","-ac","1","-ar",str(R),"-f","f32le","-"],input=base64.b64decode(d['audio_base64']),capture_output=True,check=True).stdout,dtype='<f4')
    l=np.flatnonzero(np.abs(x)>.012);a=max(0,l[0]-int(.04*R));z=min(len(x),l[-1]+int(.2*R));x=x[a:z].copy();x*=.08/np.sqrt((x[np.abs(x)>.01]**2).mean());m=int(.12*R);x[-m:]*=np.linspace(1,0,m)[:len(x[-m:])]
    if n: g=len(o)/R;C+=[' ','–',' '];A+=[g]*3;B+=[g]*3;o=np.concatenate([o,np.zeros(int(tan*R),'<f4')])
    s=len(o)/R-a/R;C+=al['characters'];A+=[round(max(0,t+s),3) for t in al[K]];B+=[round(max(0,t+s),3) for t in al[E]];o=np.concatenate([o,x])
  b=subprocess.run(["ffmpeg","-v","error","-f","f32le","-ar",str(R),"-ac","1","-i","-","-b:a","192k","-f","mp3","-"],input=np.clip(o,-1,1).astype('<f4').tobytes(),capture_output=True,check=True).stdout
  return {'audio_base64':base64.b64encode(b).decode(),'alignment':{'characters':C,K:A,E:B}}
def sozla(al):   # «فِلْمَدْرَسَتِي» → «فِي الْمَدْرَسَتِي»: экрандаги матн билан сўзлар сони бир хил бўлсин
  i=''.join(al['characters']).index('فِلْ')+2;t=al[K][i];al['characters'][i:i]=list('ي ا');al[K][i:i]=[t]*3;al[E][i:i]=[t]*3
if __name__=='__main__':
  os.makedirs(O.X,exist_ok=True)
  W=sys.argv[1].split('|') if len(sys.argv)>1 else [];J=[(u,t,s) for u in U for t in (tay(u) if 'الله' not in u else ['عَبْدُ اللَّاهِي.','عَبْدُ اللّٰهِي.']) for s in range(1,(22 if len(tay(u))==1 else 14)+1 if u in W else 10)]
  J=list(dict.fromkeys(J))
  with ThreadPoolExecutor(5) as e: R=[x for x in e.map(g,J) if x[1]]
  with ProcessPoolExecutor(4) as e: Q=[x for x in e.map(me,R) if x[1]]
  print(len(J),len(Q));D={}
  for u in U:
    q=sorted([x for x in Q if x[0][0][0]==u],key=lambda x:x[1]['j']);D[u]=[(a[0][1],a[0][2],a[1],r['j']) for a,r in q[:6]];print('\n'+u)
    for a,r in q[:3 if 'الله' not in u else 5]: print('  ',a[0][1],a[0][2],r['j'],'охирги',r['ox'],'бош',r['bosh'],'F0',r['med'],r['oxir'],'чўзиқ',r['chuziq'],r.get('alloh',''),'|',Z.qator(r))
  for t in T:
    for x in t.split('، '):
      if x in N: continue
      q=[D[y][0][2] for y in BL(x)];f='A'+os.path.basename(q[0]);N[x]=f
      if len(q)==1: d=json.load(open(q[0]))
      else: d=qosh(q)
      if 'فِلْ' in ''.join(d['alignment']['characters']): sozla(d['alignment'])
      json.dump(d,open(P+'ovoz/'+f,'w'),ensure_ascii=False)
  json.dump(N,open(P+'tanlov.json','w'),ensure_ascii=False,indent=1)

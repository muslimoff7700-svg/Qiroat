# «Ж:» қаторларини Hanafi овозида ёзади (eleven_v4; фойдаланувчи танлаган «А» вариант). ovoz_ar.py нинг ўрнига, 2-дарсдан бошлаб.
# DARS=dars-02 python3 arabcha.py ["ибора|ибора"] — қавсдаги иборалар кўпроқ вариантда ёзилади. tanlov.json да бори қайта ёзилмайди (қайта ёздириш — ўша қаторни ўчириш).
# Эъроб қаторлари («сўз: эъроб») ҳам шу ерда: irob_ar.py нинг BL жойларида бўлакларга бўлинади, ўртадаги бўлак «،» оҳангида, ҳар бўлак алоҳида ўлчанади.
# Рўйхат («،») ва савол-жавоб («؟ –») бўлакларга бўлиб ўқитилади: ҳар сўзнинг охирги ҳаракати тўлиқ чиқсин. Бошидаги «ال» — «أَل» (акс ҳолда «ит-тилмийзу»).
import os,sys,re,json,hashlib
import warnings;warnings.filterwarnings('ignore')
import numpy as np,ovoz_ar as O,talaffuz as Z
from ovoz_uz import S as SC,P
import irob_ar as IR
from concurrent.futures import ThreadPoolExecutor,ProcessPoolExecutor
import parselmouth
def band(f,ms=.09):
  s=parselmouth.Sound(f+'.wav');I=s.to_intensity(time_step=.005);v=I.values[0];e=I.xs()[v>v.max()-20][-1];x=s.values[0];a=x[int((e-ms)*22050):int(e*22050)]
  P=np.abs(np.fft.rfft(a*np.hanning(len(a)),4096))**2;h=np.fft.rfftfreq(4096,1/22050);E=lambda l,u:10*np.log10(P[(h>l)&(h<u)].sum()+1e-15)
  return E(500,1100)-E(150,450)
TB=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/bolak.json'))   # тасдиқланган эъроб бўлаклари: {бўлак: [матн, уруғ]}, кейинги дарсларда ҳам айнан шу овоз
N=json.load(open(P+'tanlov.json')) if os.path.exists(P+'tanlov.json') else {}
ir=lambda t:len(IR.bol(t))>1          # эъроб қатори
QS=lambda t:[t] if ir(t) else t.split('، ')   # tanlov.json даги калитлар
def BL(t):   # ўқитиладиган бўлаклар; эъробнинг охиргисидан бошқаси «،» билан
  if not ir(t): return re.split(r'، |(?<=؟) (?:– )?',t)
  k=IR.bol(t);return [x if x[-1]==':' or i==len(k)-1 else x+'،' for i,x in enumerate(k)]
T=list(dict.fromkeys(t for _,k,t,_ in SC if k=='A' and not all(x in N for x in QS(t))));U=list(dict.fromkeys(y for t in T for x in QS(t) if x not in N for y in BL(x)))
def tay(u):   # ўқитиладиган матнлар
  b=u.rstrip(':').replace('هَذَا','هَٰذَا').replace('هَذِهِ','هَٰذِهِ');p='،' if b[-1]=='،' else '';b=b.rstrip('،')
  if b.rstrip('.') in O.AMR: return [b.rstrip('.')+'.']   # чўзилса, «хузий», «ҳотий» (муаннас) бўлиб кетади
  if b=='اللهِ': return ['أَللَّاهِي.','اَللّٰهِي.','أَللَّٰهِي.']
  if 'أَيْنَ عَبْدُ اللهِ' in b: return ['أَيْنَ عَبْدُ اللَّاهِي؟','أَيْنَ عَبْدُ اللّٰهِي؟']
  if 'اللهِ' in b: return ['عَبْدُ اللهِ.','عَبْدُ اللَّٰهِ.','عَبْدُ اللّٰهِي.','عَبْدُ ٱللَّٰهِ.','عَبْدُ اللَّاهِي.','عَبْدُ الله.','عَبْدُاللهِ.']
  if b.endswith('صِ'): b=b.replace('صَاصِ','صَآصِ');return [b[:-1]+'ِي.']+([] if 'آ' in b else [b[:-1]+'ِيي.'])   # قَلَمُ الرَّصَاصِ: «صَاصِي» да охирги касра эшитилмайди, «صِيي» да чўзилади; фойдаланувчи «الرَّصَآصِي» (27-уруғ) ни танлаган
  if b.startswith('ال'): b='اَ'+b[1:]
  b=re.sub(r'([َُِ])ّ([.؟]?)$',r'ّ\1\2',b)   # الْكُرْسِيِّ: охирги ҳаракат ташдиддан кейин турсин, акс ҳолда full() уни чўзмайди
  f=O.full(re.sub('ٌّ([.؟]?)$',r'ُّنْ\1',b)+('' if b[-1] in '.؟' else '.'))
  if b.startswith('فِي الْمَدْرَسَةِ'): return [f,'فِي الْمَدْرَسَةِ.','فِي الْمَدْرَسَتِ.','فِلْمَدْرَسَتِي.']
  if b.startswith('التِّلْمِيذُ يَقْرَأُ الدَّرْسَ'.replace('ال','اَل',1)): return [f,'أَ'+f[2:],'أَتِّلْمِيذُ يَقْرَأُ الدَّرْسَا.','أَتِّلْمِيذُ يَقْرَأُ الدَّرْسَ.']
  q=[f]+([f.replace('اَل','أَل',1)] if b[:2]=='اَ' else [])
  if IR.oq(b)!=b: q.append(O.full(IR.oq(b)+('' if b[-1]=='.' else '.')))
  # «سَبُّورَتُنْ» ҳамма уруғда «с…уратун» бўлиб чиққан («сабб» тушган): тои марбутали сўзда иккинчи ёзуви ҳам синалади
  if ' ' not in b and b.endswith('ةٌ'): q=[b+'.'] if 'بُّور' in b else q+[b+'.']
  elif re.search('ةُ[.؟]?$',b) and len(b.split())<3: q+=[re.sub('تُو([.؟])$',r'ةُو\1',x) for x in q]
  if re.search('لْمِم.*ةُ[؟]?$',b): q+=[x.replace('الْمِم','الْمِيم').replace('أَلْمِم','أَلْمِيم').replace('اَلْمِم','اَلْمِيم') for x in q]   # «миммҳот» да «и» тушиб қолади
  return [x[:-1]+p if p else x for x in q]
def mim(F,p,I,mx,b,t0):   # «الْمِمْحَاةُ» даги «ми» нинг «и» си, мс: биринчи жарангсиз ундошдан олдинги 330 мс ичида
  g=F.get_value_at_time;vo=lambda y:p.get_value_at_time(y)>0;y=b+t0
  while y<b+1.4 and any(vo(y+k) for k in(0,.015,.03,.045)): y+=.005
  q=[(g(1,t),g(2,t),I.get_value(t)-mx) for t in np.arange(y-.33,y-.01,.005)];k=next((i for i,x in enumerate(q) if x[0]<330),len(q))+8
  return sum(5 for a,c,i in q[k:] if 285<a<440 and c>1650 and i>-12)
def tm(sn,al):   # «ـَةُ/ـَتُ» даги «т» нинг ёпилиш чуқурлиги, дБ (меъёри 18 дан юқори): «الْمِمْحَاةُو» да «т» йўқолиб, 5 чиққан
  C=''.join(al['characters']);A=al['character_start_times_seconds'];B=al['character_end_times_seconds'];I=sn.to_intensity(minimum_pitch=200,time_step=.0025);o=99
  for m in re.finditer('[َاآ]([تة])[َُِ]',C):
    if C[:m.start()].endswith('ه'): continue   # هَاتِ
    i=m.start(1);v=np.nan_to_num(np.array([I.get_value(k) for k in np.arange(A[i]-.09,B[i]+.09,.0025)]));n=len(v);j=int(n*.2)+int(v[int(n*.2):int(n*.8)].argmin());o=min(o,min(v[max(0,j-28):j+1].max(),v[j:j+44].max())-v[j])
  return float(o)
def olch(a):
  (u,t,s),f=a;r=Z.olch(f);sn,al=Z.och(f)
  F=sn.to_formant_burg(time_step=.005,maximum_formant=5000);I=sn.to_intensity(time_step=.005);p=sn.to_pitch(time_step=.005,pitch_floor=60,pitch_ceiling=300)
  xs=np.array(I.xs());v=I.values[0];mx=v.max();e=xs[v>mx-26][-1];b=xs[v>mx-26][0]
  g=lambda x:(F.get_value_at_time(1,x),F.get_value_at_time(2,x))
  vo=[y for y in np.arange(b,e,.005) if p.get_value_at_time(y)>0];e0=e;e=vo[-1] if vo and e-vo[-1]<.15 else e
  nz=band(f)>-21   # бурун товушидан кейинги «у»: F1 ва F2 қўшилиб кетади, спектрдан ажратилади
  c=u.rstrip('.؟:،');c=c[:-1] if c[-1]=='ّ' else c;k='s' if c[-1]=='ْ' else 'u' if c.endswith('ُوا') else {'ُ':'u','َ':'a','ِ':'i','ا':'a','ي':'i'}.get(c[-1],'n') if not c.endswith('ًا') else 'n';o=0
  if k=='s': o=100   # сукун билан тугаган амр (اُكْتُبْ): охирида унли йўқ, ўлчанмайди
  elif k!='n':   # охирги ҳаракатнинг ҳақиқий узунлиги, мс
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
  n=len(r['U']);j=r['jarima']*min(1,7/max(n,1))   # узун бўлакда ҳарф вақтлари силжийди: ички ўлчов хатоси охирги ҳаракатни босиб кетмасин
  if u[-1]=='،': j-=min(4,max(0,r['oxir']+1))*.8+min(4,max(0,r['ohang']))*.6   # гап давом этади: оҳанг тушиши шарт эмас
  L=(60,130) if u.rstrip(':.') in O.AMR else (80,190) if k!='n' else (60,170)
  j+=max(0,L[0]-o)/12+max(0,o-L[1])/40
  if u.startswith('ال'): j+=max(0,430-r['bosh'][0])/40+max(0,r['bosh'][1]-1850)/100
  if 'الله' in u:
    q=[y for y in np.arange(b,e,.005) if I.get_value(y)>mx-14 and (g(y)[0] or 0)>480 and y>(b+.55*(e-b) if 'أَيْنَ' in u else b+.18)]
    r['alloh']=(5*len(q),*(int(np.median([g(y)[n] for y in q])) if q else 0 for n in(0,1)));j=max(0,130-5*len(q))/15+max(0,r['alloh'][2]-1300)/60+max(0,80-o)/12+(3 if r['oxir']>0 else 0)
  if 'الْمِم' in u: r['mim']=mim(F,p,I,mx,b,.5 if u.startswith('هَاتِ') else .15);j+=max(0,50-r['mim'])/5
  j+=4*abs(np.log2(max(r['med'],1)/128)) if r['med'] else 9
  q=np.flatnonzero(v>mx-32);r['tx']=round(float(sum(x*.005-.15 for x in np.diff(q) if x*.005>.15)),2);j+=12*r['tx']   # бўлак ичидаги ортиқча тўхташ
  r['tm']=tm(sn,al);j+=max(0,16-r['tm'])   # «т» тушиб қолмаганми
  r['uzun']=e0-b;r['j']=round(float(j),2);return r
def me(a):
  try: return a,olch(a)
  except Exception as e: return a,None
def g0(j):
  u,t,s=j;r=O.gen('hanafi','eleven_v4',t,seed=s);return j,r and r[0][:-4]+'.json'
def g(j):
  try: return g0(j)
  except Exception as e: print('ХАТО',j,repr(e)[:150]);return j,None
K='character_start_times_seconds';E='character_end_times_seconds'
def baland(x,R):   # охирги ҳаракат (130 мс) паст айтилган бўлса, чўққидан −18 дБ гача кўтаради (кўпи билан 6 дБ)
  n=int(.02*R);v=np.array([20*np.log10(np.sqrt((x[i:i+n]**2).mean())+1e-6) for i in range(0,len(x)-n,n)]);m=v.max();e=np.flatnonzero(v>m-28)[-1]+1;l=np.median(v[max(0,e-5):e]);g=min(6,max(0,m-18-l))
  if g<.5: return x
  a=e*n-int(.13*R);y=np.ones(len(x),'<f4');k=int(.03*R);y[a:]=10**(g/20);y[a-k:a]=np.linspace(1,10**(g/20),k);return x*y
def qosh(q,tan=.45,ora=' – '):   # савол ва жавоб: орасида tan с тўхташ, охирлари кесилмайди
  import base64,subprocess
  o=np.zeros(0,'<f4');C=[];A=[];B=[];R=44100
  for n,f in enumerate(q):
    d=json.load(open(f));al=d['alignment'];x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i","pipe:0","-ac","1","-ar",str(R),"-f","f32le","-"],input=base64.b64decode(d['audio_base64']),capture_output=True,check=True).stdout,dtype='<f4')
    l=np.flatnonzero(np.abs(x)>.012);a=max(0,l[0]-int(.04*R));z=min(len(x),l[-1]+int(.2*R));x=x[a:z].copy();x*=.08/np.sqrt((x[np.abs(x)>.01]**2).mean());x=baland(x,R);m=int(.12*R);x[-m:]*=np.linspace(1,0,m)[:len(x[-m:])]
    if n: g=len(o)/R;C+=list(ora);A+=[g]*len(ora);B+=[g]*len(ora);o=np.concatenate([o,np.zeros(int(tan*R),'<f4')])
    s=len(o)/R-a/R;C+=al['characters'];A+=[round(max(0,t+s),3) for t in al[K]];B+=[round(max(0,t+s),3) for t in al[E]];o=np.concatenate([o,x])
  b=subprocess.run(["ffmpeg","-v","error","-f","f32le","-ar",str(R),"-ac","1","-i","-","-b:a","192k","-f","mp3","-"],input=np.clip(o,-1,1).astype('<f4').tobytes(),capture_output=True,check=True).stdout
  return {'audio_base64':base64.b64encode(b).decode(),'alignment':{'characters':C,K:A,E:B}}
def sozla(al):   # «فِلْمَدْرَسَتِي» → «فِي الْمَدْرَسَتِي»: экрандаги матн билан сўзлар сони бир хил бўлсин
  i=''.join(al['characters']).index('فِلْ')+2;t=al[K][i];al['characters'][i:i]=list('ي ا');al[K][i:i]=[t]*3;al[E][i:i]=[t]*3
def tayyor():   # олдинги дарсларда ёзилгани: {ибора: файл}; кредит кетмайди. Яхлит қатор ва алоҳида ўқитилган битта бўлак (янги дарс устун)
  import glob;o={}
  for f in sorted(glob.glob(os.path.dirname(os.path.abspath(__file__))+'/../dars-*/tanlov.json')):
    d=os.path.dirname(f)+'/'
    if os.path.realpath(d)!=os.path.realpath(P): o.update({k.rstrip('.'):d+'ovoz/'+v for k,v in json.load(open(f)).items()})
  return o
SARF=.45   # eleven_v4: битта белгига кредит (луғат ёзувидан ўлчанган)
if __name__=='__main__':
  import shutil;os.makedirs(O.X,exist_ok=True);H=os.environ.get('HISOB')   # HISOB=1 — ёздирмайди, фақат сарфини чиқаради
  W=sys.argv[1].split('|') if len(sys.argv)>1 else [];TY={k:v for k,v in tayyor().items() if k not in [w.rstrip('.') for w in W]}
  for x in dict.fromkeys(x for t in T for x in QS(t) if x not in N):   # яхлит қатор тайёр бўлса, файли кўчирилади
    f=TY.get(x.rstrip('.'))
    if f:
      print('тайёр',x[:60]);N[x]=os.path.basename(f)
      if not H: os.makedirs(P+'ovoz',exist_ok=True);shutil.copy(f,P+'ovoz/')
  U=list(dict.fromkeys(y for t in T for x in QS(t) if x not in N for y in BL(x)));TY={u:TY[u.rstrip('.')] for u in U if u.rstrip('.') in TY}
  TB={k:v for k,v in TB.items() if k not in TY};U=[u for u in U if u not in TY]
  J=[(u,t,s) for u in U if u not in TB for t in (tay(u) if 'الله' not in u or 'أَيْنَ' in u or u[-1]==':' else ['عَبْدُ اللَّاهِي.','عَبْدُ اللّٰهِي.']) for s in range(1,(30 if len(tay(u))==1 else 16)+1 if u in W else 9 if len(tay(u))>1 else 13)]
  J=list(dict.fromkeys(J));NT=int(os.environ.get('NT','0'))   # NT=4 — ҳар ибора жами 4 марта ўқитилади (бир нечта ёзуви бўлса, ўртада тақсимланади)
  if NT: J=[j for u in dict.fromkeys(j[0] for j in J) for j in sorted((j for j in J if j[0]==u),key=lambda j:j[2])[:NT]]
  if H: print('тайёр бўлак',list(TY),'\nянги',[u for u in U if u not in TB],'\nкредит ≈',round(SARF*(sum(len(t) for _,t,_ in J)+sum(len(TB[u][0]) for u in U if u in TB))));sys.exit()
  with ThreadPoolExecutor(4) as e: R=[x for x in e.map(g,J) if x[1]]
  with ProcessPoolExecutor(4) as e: Q=[x for x in e.map(me,R) if x[1]]
  print(len(J),len(Q));D={u:[(*TB[u],g0((u,*TB[u]))[1],0)] for u in U if u in TB};D.update({u:[('',0,f,0)] for u,f in TY.items()})
  for u in U:
    if u in TB: continue
    q=[x for x in Q if x[0][0][0]==u];md=np.median([x[1]['uzun'] for x in q])
    for x in q: x[1]['j']=round(x[1]['j']+3*abs(float(np.log2(x[1]['uzun']/md))),2)   # тезлиги одатдагидек
    q.sort(key=lambda x:x[1]['j']);D[u]=[(a[0][1],a[0][2],a[1],r['j']) for a,r in q[:6]];print('\n'+u)
    for a,r in q[:3 if 'الله' not in u else 5]: print('  ',a[0][1],a[0][2],r['j'],'охирги',r['ox'],'бош',r['bosh'],'F0',r['med'],r['oxir'],'тўхт',r['tx'],'чўзиқ',r['chuziq'],r.get('alloh',''),r.get('mim',''),'|',Z.qator(r))
  for t in T:
    for x in QS(t):
      if x in N: continue
      q=[D[y][0][2] for y in BL(x)];f='AB'[ir(x)]+hashlib.md5(''.join(q).encode()).hexdigest()[:12]+'.json';N[x]=f
      if len(q)==1: d=json.load(open(q[0]))
      else: d=qosh(q,.32,' ') if ir(x) else qosh(q,.45,' – ' if '–' in x else ' ')
      if 'فِلْ' in ''.join(d['alignment']['characters']): sozla(d['alignment'])
      json.dump(d,open(P+'ovoz/'+f,'w'),ensure_ascii=False)
  json.dump(N,open(P+'tanlov.json','w'),ensure_ascii=False,indent=1)

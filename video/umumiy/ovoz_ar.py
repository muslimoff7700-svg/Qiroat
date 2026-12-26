# Эъроб қаторлари («сўз: …») учун кейин irob_ar.py ни юргизинг. «Ж:» қаторларини Hanafi овозида ёзади: ҳар ибора NT марта ўқитилади, сўз охири энг тўлиқ чиққани олинади.
# DARS=dars-02 NT=12 python3 ovoz_ar.py   (tanlov.json да бори қайта ёзилмайди; қайта ёздириш учун ўша қаторни ўчиринг)
# Керак: pip install numpy praat-parselmouth, ffmpeg
import re,math,shutil,random
import json,os,subprocess,base64,time,sys,hashlib
from concurrent.futures import ThreadPoolExecutor
import parselmouth,numpy as np
from ovoz_uz import S,P
X=P+'chiqish/arab/'
V={'hanafi':'DWMVT5WflKt0P8OPpIrY','haytham':'IES4nrmZdUBHByLBde0P','jeddawi':'yXEnnEln9armDCyhkXcA','yahya':'QRq5hPRAKf5ZhSlTBH6r','jawad':'JoySr0ZYKEotnyhsN3Fi'}
def gen(v,m,t,**o):
    f=X+hashlib.md5(f'{v}{m}{t}{o}'.encode()).hexdigest()[:12]+'.json'
    if not os.path.exists(f):
        b=json.dumps({"text":t,"model_id":m,**({} if m=='eleven_multilingual_v2' else {"language_code":"ar"}),**o},ensure_ascii=False)
        for a in range(5):
            r=subprocess.run(["curl","-sS","-m","60","-o",f+".t","-w","%{http_code}","-H","Content-Type: application/json","--data-binary",b,f"https://api.elevenlabs.io/v1/text-to-speech/{V.get(v,v)}/with-timestamps?output_format=mp3_44100_128"],capture_output=True,text=True).stdout
            if r=="200": os.rename(f+".t",f);break
            if r!="429": print(v,m,r,open(f+".t").read()[:200]);return None
            time.sleep(2+a)
    d=json.load(open(f));w=f[:-5]+'.wav'
    if not os.path.exists(w): subprocess.run(["ffmpeg","-v","error","-y","-i","pipe:0","-ac","1","-ar","22050",w],input=base64.b64decode(d['audio_base64']),check=True)
    return w,d['alignment']
# тўхташда сўз охири тўлиқ ўқилиши учун: фақат охирги сўзнинг охирги ҳаракати чўзиб ёзилади
def full(t):
    m=re.match(r'^(.*?)([.؟]?)$',t);b,p=m[1],m[2] or '.'
    if b.endswith('ًا'): return b[:-2]+'َنْ'+p
    if b[-1] not in 'ًٌٍَُِ': return b+p   # сукун ёки чўзиқ ҳарф: ўз ҳолича
    v=b[-1];s=b[:-1]
    if s.endswith('ة'): s=s[:-1]+'ت'
    return s+{'ُ':'ُو','َ':'َا','ِ':'ِي','ٌ':'ُنْ','ٍ':'ِنْ','ً':'َنْ'}[v]+p
# «сўз: эъроб» — сўз алоҳида ўқилади (охири тўлиқ), эъроб эса вергулларда тўхтамай, қўшиб ўқилади: ҳаракатлар қисқа, табиий чиқади
AMR=('خُذِ','هَاتِ')   # чўзилса «хузий», «ҳотий» (муаннас) бўлиб кетади
# экрандаги ёзув ўзгармайди, фақат ўқитилиши: аслича берилса, «а» ўрнига «у/о» чиққан (фойдаланувчи эътирози)
OQ={'لِالْتِقَاءِ':'لِلْتِقَآءِ','الْمَكَانِيَّةِ':'الْمَكَاانِيَّةِ','عَبْدُ اللهِ':'عَبْدُ اللَّهِ'}
def ayt(t):
    for a,b in OQ.items(): t=t.replace(a,b)
    if ': ' in t: h,b=t.split(': ',1);return (h if h in AMR else full(h).rstrip('.'))+'، '+full(b.replace('،',''))
    q=t.split('، ');return '، '.join(full(x).rstrip('.') if i<len(q)-1 else full(x) for i,x in enumerate(q))
def kind(t):
    b=t.rstrip('.؟');return {'ُ':'u','َ':'a','ِ':'i','ٌ':'n','ا':'n' if b.endswith('ًا') else 'a'}.get(b[-1],'x')   # x: охири ўлчанмайди, фақат баландлик
def score(w,k):
    s=parselmouth.Sound(w);I=s.to_intensity(time_step=.01);mx=I.values.max();ts=[t for t,x in zip(I.xs(),I.values[0]) if x>mx-24];e=ts[-1]
    F=s.to_formant_burg(time_step=.01,maximum_formant=5000);p=s.to_pitch(time_step=.01)
    vt=[t for t in np.arange(e-.4,e,.01) if p.get_value_at_time(t)>0];d=len(vt)*.01
    if not vt: return -9,0,0,0
    if k=='x': return 1,0,0,round(d,2)
    q=vt[-22:-3] if k!='n' else vt[-28:-12] or vt
    f1,f2=[float(np.nanmedian([F.get_value_at_time(n,t) for t in q])) for n in(1,2)]
    if f1!=f1 or f2!=f2: return -9,0,0,0
    ok={'u':(1100-f2)/300,'n':(1250-f2)/300,'a':(f1-520)/120,'i':(f2-1750)/200}[k]
    return round(min(ok,1.5)+min(d,.25)*4,2),int(f1),int(f2),round(d,2)
MODELS={'v2':('eleven_multilingual_v2',dict(voice_settings=dict(stability=.6,similarity_boost=.8,style=0,use_speaker_boost=True,speed=.9))),'v4':('eleven_v4',{})}
def meas(w,a=None,b=None):
    s=parselmouth.Sound(w); s=s if a is None else s.extract_part(a,b)
    F=s.to_formant_burg(time_step=.01,maximum_formant=5000);p=s.to_pitch(time_step=.01);I=s.to_intensity(time_step=.01);mx=I.values.max()
    ts=[t for t,x in zip(I.xs(),I.values[0]) if x>mx-12 and p.get_value_at_time(t)>0]
    if not ts:return None
    m=lambda f:int(np.nanmedian([f(t) for t in ts]));return dict(F0=m(p.get_value_at_time),F1=m(lambda t:F.get_value_at_time(1,t)),F2=m(lambda t:F.get_value_at_time(2,t)),d=round(len(ts)*.01,2))

# узун эъроб ўртасидаги ортиқча тўхташлар (0.35 сониядан ошгани), жами сония
def tuxt(w):
    I=parselmouth.Sound(w).to_intensity(time_step=.01);b=I.values[0]>I.values.max()-32;q=np.flatnonzero(b);d=np.diff(q)*.01;return float(sum(x-.35 for x in d if x>.35))
if __name__=="__main__":
    os.makedirs(X,exist_ok=True);os.makedirs(P+'ovoz',exist_ok=True);v=os.environ.get('OVOZ','hanafi');NT=int(os.environ.get('NT','10'))
    N=json.load(open(P+'tanlov.json')) if os.path.exists(P+'tanlov.json') else {}
    # рўйхат («،» билан) битта нафасда ўқилади: сўзлар оҳанги бир хил чиқсин
    U=[t for t in dict.fromkeys(t for _,k,t,_ in S if k=='A') if t not in N and not all(x in N for x in t.split('، '))]
    say=ayt
    J=[(t,s) for t in U for s in range(1,NT+1)];M=MODELS['v2']
    with ThreadPoolExecutor(5) as e: R=dict(zip(J,e.map(lambda j:gen(v,M[0],say(j[0]),seed=j[1],**M[1]),J)))
    for t in U:
        c=[];dm=float(np.median([parselmouth.Sound(R[t,s][0]).duration for s in range(1,NT+1) if R[t,s]] or [1]))   # одатдагидан узун чиққани — такрор ёки ортиқча тўхташ
        for s in range(1,NT+1):
            r=R[t,s];m=r and meas(r[0])
            if m: c.append((score(r[0],kind(t))[0]-2*tuxt(r[0])-3*max(0,parselmouth.Sound(r[0]).duration/dm-1.25)-4*abs(math.log2(m['F0']/125)),s,r[0]))   # 125 Гц: дарсдаги ўртача баландлик
        if not c: print('ЁЗИЛМАДИ',t);continue
        c.sort(reverse=True);f='A'+os.path.basename(c[0][2])[:-4]+'.json';shutil.copy(c[0][2][:-4]+'.json',P+'ovoz/'+f);N[t]=f;print(t,'вариант',c[0][1],round(c[0][0],2))
    json.dump(N,open(P+'tanlov.json','w'),ensure_ascii=False,indent=1)

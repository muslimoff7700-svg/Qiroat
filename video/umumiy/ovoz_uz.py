import re,json,os,subprocess,hashlib,base64,time,sys
from concurrent.futures import ThreadPoolExecutor
# Сценарийни ўқийди (S) ва «Д:» қаторларини Davronbek овозида ёзади. DARS=dars-01 python3 ovoz_uz.py
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..',os.environ.get('DARS','dars-01'),'');VO={'U':('agoC45V78njTIxYzwmSb','uz')}
S=[];sec=0
for l in open(P+'ssenariy.txt'):
    l=l.strip()
    if re.match(r'^\d+\. ',l): sec+=1
    m=re.match(r'^([ДЖ]): (.*?)(?:\s+\[танаффус (\d+) с\])?$',l)
    if m: k='U' if m[1]=='Д' else 'A';S.append((sec,k,m[2],float(m[3]) if m[3] else (.45 if k=='U' else .7)))
ZB=sec  # охирги бўлим (хулоса)
# BOLIM=7 (ёки 3,4,5): фақат шу бўлимлар — намуна учун
if os.environ.get('BOLIM'): S=[x for x in S if str(x[0]) in os.environ['BOLIM'].split(',')]
# ёзилиши билан ўқилиши фарқ қиладиган гаплар (масалан, «тои» ўзбекча «о» билан чиқиши учун лотинча): сўзлар сони бир хил бўлсин
SAY=json.load(open(P+'oqilishi.json')) if os.path.exists(P+'oqilishi.json') else {}
say=lambda t:SAY.get(t,t)
fn=lambda k,t:P+'ovoz/'+k+hashlib.md5((VO[k][0]+say(t)).encode()).hexdigest()[:12]+'.json'
# изофадаги «и» («феъли амр») «қаламни», «-нинг» даги каби қисқа ўзбекча «и» бўлсин: 4 марта ёздириб, энг яқини олинади
IZ=re.compile(r'(?:феъли амр|исми ишора|зарфи макон)');BET=4
def izo(f):
    import parselmouth,numpy as np
    d=json.load(open(f));al=d['alignment'];t=''.join(al['characters']);w=f+'.wav'
    subprocess.run(["ffmpeg","-v","error","-y","-i","pipe:0","-ac","1","-ar","22050",w],input=base64.b64decode(d['audio_base64']),check=True)
    F=parselmouth.Sound(w).to_formant_burg(time_step=.005,maximum_formant=5000);os.remove(w);q=[]
    for m in IZ.finditer(t.lower()):
        i=t.index(' ',m.start())-1;a,b=al['character_start_times_seconds'][i],al['character_end_times_seconds'][i];x=np.linspace(a+(b-a)*.2,b-(b-a)*.2,9)
        g=lambda n:float(np.nanmedian([F.get_value_at_time(n,y) for y in x]));q.append(max(0,g(1)-430)+max(0,1950-g(2))/3)   # ўзбекча «и»: F1 ≈ 410, F2 ≈ 2000–2400
    return max(q)
def one(j):
    k,t=j;f=fn(k,t)
    if os.path.exists(f): return 0
    if not IZ.search(say(t).lower()): return yoz(k,t,f)
    V=[f'{f}.{n}' for n in range(1,BET+1)];c=sum(yoz(k,t,v,n) for n,v in enumerate(V,1));V=[v for v in V if os.path.exists(v)]
    if V: q=sorted((round(izo(v)),v) for v in V);print('изофа «и»си',t[:40],[x for x,_ in q]);os.rename(q[0][1],f);[os.remove(v) for _,v in q[1:]]
    return c
def yoz(k,t,f,seed=None):
    b=json.dumps({"text":say(t),"model_id":"eleven_v4","language_code":VO[k][1],**({"seed":seed} if seed else {})},ensure_ascii=False)
    for a in range(6):
        r=subprocess.run(["curl","-sS","-m","90","-o",f+".tmp","-w","%{http_code}","-H","Content-Type: application/json","--data-binary",b,f"https://api.elevenlabs.io/v1/text-to-speech/{VO[k][0]}/with-timestamps?output_format=mp3_44100_128"],capture_output=True,text=True)
        if r.stdout=="200": os.rename(f+".tmp",f);return len(t)
        if r.stdout!="429": break
        time.sleep(2+a)
    print("ХАТО",r.stdout,t[:40],open(f+".tmp",errors="replace").read()[:300]);return 0
if __name__=="__main__":
    os.makedirs(P+'ovoz',exist_ok=True);J=list(dict.fromkeys((k,t) for _,k,t,_ in S if k=='U'))
    print(len(J),sum(len(t) for _,t in J),flush=True)
    with ThreadPoolExecutor(3) as ex: print('сарфланди',sum(ex.map(one,J)))

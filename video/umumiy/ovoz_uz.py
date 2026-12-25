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
def one(j):
    k,t=j;f=fn(k,t)
    if os.path.exists(f): return 0
    b=json.dumps({"text":say(t),"model_id":"eleven_v4","language_code":VO[k][1]},ensure_ascii=False)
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

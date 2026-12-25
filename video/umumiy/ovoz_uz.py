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
# «-ни» ва изофадаги «и» «билан» даги каби қисқа ўқилсин (фойдаланувчи танлаган): гап лотинча, шу «и» эса нуқтасиз «ı» билан берилади.
# oqilishi.json да "*и": "ı" бўлса ишлайди (1-видеонинг тайёр овозига тегмаслик учун)
QI=SAY.pop('*и','')
# "*сўз": {"ишора": "işora"} — сўз (қўшимчаси билан ҳам) шундай ёзиб ўқитилади, бундай гап бутунлай лотинча берилади
SZ=SAY.pop('*сўз',{});SR=re.compile(r'\b('+'|'.join(sorted(SZ,key=len,reverse=True))+')',re.I) if SZ else None
KI=re.compile(r"((?:\b(?!яъни\b|қани\b)[а-яёўқғҳ]+н|\bфеъл|\bисм(?=и ишора)|\bзарф(?=и макон)))и\b",re.I)
LT=dict(zip('абвгдезийклмнопрстуфхъэўқғҳ',['a','b','v','g','d','e','z','i','y','k','l','m','n','o','p','r','s','t','u','f','x','ʼ','e','oʻ','q','gʻ','h']));LT.update({'ж':'j','ч':'ch','ш':'sh','ё':'yo','ю':'yu','я':'ya','ц':'ts','ь':''})
def lot(t):
    o='';b=' '
    for c in t:
        l=c.lower();x='ye' if l=='е' and not (b.isalpha() and b not in 'аеёиоуэюяўъ') else LT.get(l,c);o+=x[:1].upper()+x[1:] if c!=l else x;b=l
    return o
def say(t):
    if t in SAY: return SAY[t]
    if not (QI and KI.search(t)) and not (SR and SR.search(t)): return t
    t=KI.sub(lambda m:m[1]+QI,t) if QI else t
    return lot(SR.sub(lambda m:(lambda x:x[:1].upper()+x[1:] if m[0][0].isupper() else x)(SZ[m[1].lower()]),t) if SR else t)
fn=lambda k,t:P+'ovoz/'+k+hashlib.md5((VO[k][0]+say(t)).encode()).hexdigest()[:12]+'.json'
# қисқа «ı» ни ўлчайди: F2 1650 дан ошса, чўзиқ «ӣ» га ўхшаб қолган; шунда яна ёздирилади (кўпи билан BET марта), энг яхшиси олинади
BET=int(os.environ.get('BET','3'))
def izo(f):
    import parselmouth,numpy as np
    d=json.load(open(f));al=d['alignment'];w=f+'.wav'
    subprocess.run(["ffmpeg","-v","error","-y","-i","pipe:0","-ac","1","-ar","22050",w],input=base64.b64decode(d['audio_base64']),check=True)
    F=parselmouth.Sound(w).to_formant_burg(time_step=.005,maximum_formant=5000);os.remove(w);q=[]
    for c,a,b in zip(al['characters'],al['character_start_times_seconds'],al['character_end_times_seconds']):
        if c==QI: q.append(round(float(np.nanmedian([F.get_value_at_time(2,y) for y in np.linspace(a+(b-a)*.2,b-(b-a)*.2,9)]))))
    return q
# «maf-ulun» да «ф» ёнидаги «ҳ» га ўхшаш шовқин, «işora» да «ш» дан кейинги нафас бўшлиғи (мс): 45 гача — меъёр
def shov(f):
    import parselmouth,numpy as np
    d=json.load(open(f));al=d['alignment'];C=''.join(al['characters']);A=al['character_start_times_seconds'];B=al['character_end_times_seconds'];w=f+'.wav'
    subprocess.run(["ffmpeg","-v","error","-y","-i","pipe:0","-ac","1","-ar","22050",w],input=base64.b64decode(d['audio_base64']),check=True)
    s=parselmouth.Sound(w);os.remove(w);I=s.to_intensity(time_step=.005);p=s.to_pitch(time_step=.005);x=s.values[0];q=[]
    def fr(a,b):
        o=[]
        for y in np.arange(a,b,.01):
            v=x[max(0,int((y-.01)*22050)):int((y+.01)*22050)]
            if len(v)<100: break
            P2=np.abs(np.fft.rfft(v*np.hanning(len(v)),1024))**2;h=np.fft.rfftfreq(1024,1/22050);k=h>700;o.append(((P2[k]*h[k]).sum()/(P2[k].sum()+1e-12),I.get_value(y),p.get_value_at_time(y)>0))
        return o
    for m in re.finditer('maf-ulun',C,re.I):
        o=fr(A[m.start()]-.02,B[m.start()+6]);k=[i for i,z in enumerate(o) if z[0]>4300 and not z[2]]
        if not k: q.append(200);continue
        mx=max(z[1] for z in o);q.append(10*max(sum(1 for z in o[4:k[0]] if not z[2]),sum(1 for z in o[k[-1]+1:] if z[1]<mx-16 or not z[2])))
    for m in re.finditer('işora',C,re.I):
        o=fr(A[m.start()]-.06,B[m.start()+3]);k=[i for i,z in enumerate(o) if z[0]>2600 and not z[2]]
        if not k: q.append(200);continue
        L=k[-1]+1;sh=max(o[i][1] for i in k);n=0
        while L<len(o) and not (o[L][2] and o[L][1]>sh-3): n+=1;L+=1
        q.append(10*n+(100 if max(o[i][0] for i in k)>5200 else 0))
    return q
def one(j):
    k,t=j;f=fn(k,t)
    if os.path.exists(f): return 0
    if say(t)==t: return yoz(k,t,f)
    V=[];c=0
    for n in range(1,BET+1):
        v=f'{f}.{n}';c+=yoz(k,t,v,n)
        if os.path.exists(v): q=izo(v);z=shov(v);V.append((sum(max(0,x-1650) for x in q)+5*sum(max(0,x-45) for x in z),n,v,q+z))
        if V and min(V)[0]==0: break
    if V: V.sort();print('«ı»',t[:40],V[0][3],f'({len(V)} марта)',flush=True);os.rename(V[0][2],f);[os.remove(v[2]) for v in V[1:]]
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

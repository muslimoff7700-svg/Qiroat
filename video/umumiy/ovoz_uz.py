import re,json,os,subprocess,hashlib,base64,time,sys,glob,shutil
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
# "*эга": [ўзаклар] — эгалик «-и/-си» («охири», «мубтадоси», «хабарига») ҳам шундай қисқа «ı»
EG=SAY.pop('*эга',None);EG=re.compile(r'\b('+'|'.join(sorted(EG,key=len,reverse=True))+r')(с?)и(?=(?:да|дан|га|н[иı]|нинг|даги|ники|дир)?\b)',re.I) if EG else None
KI=re.compile(r"((?:\b(?!яъни\b|қани\b)[а-яёўқғҳ]+н|\bфеъл|\bисм(?=и ишора)|\bзарф(?=и макон)|\bҳарф(?=и жар)))и\b|([а-яёўқғҳ]+им)и(?=з)",re.I)   # иккинчиси — «дарсимизда», «кўрганимиз»
LT=dict(zip('абвгдезийклмнопрстуфхъэўқғҳ',['a','b','v','g','d','e','z','i','y','k','l','m','n','o','p','r','s','t','u','f','x','ʼ','e','oʻ','q','gʻ','h']));LT.update({'ж':'j','ч':'ch','ш':'sh','ё':'yo','ю':'yu','я':'ya','ц':'ts','ь':''})
def lot(t):
    o='';b=' '
    for c in t:
        l=c.lower();x='ye' if l=='е' and not (b.isalpha() and b not in 'аеёиоуэюяўъ') else LT.get(l,c);o+=x[:1].upper()+x[1:] if c!=l else x;b=l
    return o
def say(t):
    if t in SAY: return SAY[t]
    if not (QI and KI.search(t)) and not (SR and SR.search(t)) and not (EG and EG.search(t)): return t
    t=KI.sub(lambda m:(m[1] or m[2])+QI,t) if QI else t
    t=EG.sub(lambda m:m[1]+m[2]+QI,t) if EG else t
    return lot(SR.sub(lambda m:(lambda x:x[:1].upper()+x[1:] if m[0][0].isupper() else x)(SZ[m[1].lower()]),t) if SR else t)
fn=lambda k,t:P+'ovoz/'+k+hashlib.md5((VO[k][0]+say(t)).encode()).hexdigest()[:12]+'.json'
# қисқа «ı» ни ўлчайди: F2 1650 дан ошса, чўзиқ «ӣ» га ўхшаб қолган; шунда яна ёздирилади (кўпи билан BET марта), энг яхшиси олинади
BET=int(os.environ.get('BET','3'));URUG=int(os.environ.get('URUG','0'))   # URUG=8 — бошқа уруғлардан бошлаб (олдингилари ёқмаса)
def izo(f):
    import parselmouth,numpy as np
    d=json.load(open(f));al=d['alignment'];w=f+'.wav'
    subprocess.run(["ffmpeg","-v","error","-y","-i","pipe:0","-ac","1","-ar","22050",w],input=base64.b64decode(d['audio_base64']),check=True)
    s=parselmouth.Sound(w);F=s.to_formant_burg(time_step=.005,maximum_formant=5000);p=s.to_pitch(time_step=.005);os.remove(w);q=[]
    for c,a,b in zip(al['characters'],al['character_start_times_seconds'],al['character_end_times_seconds']):
        if c==QI: q.append(round(float(np.nanmedian([F.get_value_at_time(2,y) for y in np.linspace(a+(b-a)*.2,b-(b-a)*.2,9)]))))
        if c==QI and EG and sum(p.get_value_at_time(y)>0 for y in np.arange(a-.03,b+.03,.005))<5: q[-1]=2000   # «қисми» да «и» тушиб қолса
    return q
# «maf-ʼuulun» да товушлар тартиби ва узунлиги, «işora» да «ш» дан кейинги нафас бўшлиғи (мс): 45 гача — меъёр
def shov(f):
    import parselmouth,numpy as np
    d=json.load(open(f));al=d['alignment'];C=''.join(al['characters']);A=al['character_start_times_seconds'];B=al['character_end_times_seconds'];w=f+'.wav'
    subprocess.run(["ffmpeg","-v","error","-y","-i","pipe:0","-ac","1","-ar","22050",w],input=base64.b64decode(d['audio_base64']),check=True)
    s=parselmouth.Sound(w);os.remove(w);I=s.to_intensity(time_step=.005);p=s.to_pitch(time_step=.005);x=s.values[0];q=[]
    def fr(a,b,st=.01):
        o=[]
        for y in np.arange(a,b,st):
            v=x[max(0,int((y-.01)*22050)):int((y+.01)*22050)]
            if len(v)<100: break
            P2=np.abs(np.fft.rfft(v*np.hanning(len(v)),1024))**2;h=np.fft.rfftfreq(1024,1/22050);k=h>700;o.append(((P2[k]*h[k]).sum()/(P2[k].sum()+1e-12),I.get_value(y),p.get_value_at_time(y)>0))
        return o
    F=s.to_formant_burg(time_step=.005,maximum_formant=5000)
    for m in re.finditer("maf-ʼuul",C,re.I):   # «мафъулун»: «а» қисқа, «ф», кейин «ъ» (арабча ع каби 40–130 мс бўғиқ овоз), кейин чўзиқ «у» (130 мс дан)
        a=A[m.start()];n=int((B[m.end()-1]-a)/.005);o=fr(a,B[m.end()-1],.005);f=[i for i,z in enumerate(o) if z[0]>3500 and not z[2]]
        if not f: q.append(300);continue
        g=lambda k,i:F.get_value_at_time(k,a+i*.005);mx=max(z[1] for z in o);v=[i for i in range(f[0]) if o[i][1]>mx-9 and g(1,i)>450]
        if not v: q.append(300);continue
        va=5*len(v);old=5*(f[0]-v[-1]-1);k=f[-1]+1;ayn=0   # old — «ф» дан олдинги бўғилиш: катта бўлса, «маъфулун» эшитилади
        while k<len(o) and not (o[k][2] and o[k][1]>mx-10): ayn+=5;k+=1
        vu=5*sum(1 for i in range(k,len(o)) if o[i][2] and o[i][1]>mx-12)
        print('   мафъулун: а',va,'ф дан олдин',old,'ъ',ayn,'у',vu);q.append(45+max(0,45-va)+max(0,va-100)//2+2*max(0,old-20)+2*max(0,40-ayn)+max(0,ayn-130)+max(0,130-vu))
    for m in re.finditer('işora',C,re.I):
        o=fr(A[m.start()]-.06,B[m.start()+3]);k=[i for i,z in enumerate(o) if z[0]>2600 and not z[2]]
        if not k: q.append(200);continue
        L=k[-1]+1;sh=max(o[i][1] for i in k);n=0
        while L<len(o) and not (o[L][2] and o[L][1]>sh-3): n+=1;L+=1
        q.append(10*n+(100 if max(o[i][0] for i in k)>5200 else 0))
    return q
# «мафъулун» нинг «а» си 100 мс дан узун чиқса, унли ўртасидан бутун тебраниш даврларини олиб, 85 мс га келтиради (python3 -c "from ovoz_uz import *;qisq(файл)")
def qisq(f,mq=.085):
    import parselmouth,numpy as np
    d=json.load(open(f));al=d['alignment'];A=al['character_start_times_seconds'];B=al['character_end_times_seconds'];C=''.join(al['characters']);R=44100
    x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i","pipe:0","-ac","1","-ar",str(R),"-f","f32le","-"],input=base64.b64decode(d['audio_base64']),capture_output=True,check=True).stdout,dtype='<f4').copy()
    for m in re.finditer('maf-ʼuul',C,re.I):
        s=parselmouth.Sound(x.astype(float),R);F=s.to_formant_burg(time_step=.005,maximum_formant=5000);I=s.to_intensity(time_step=.005);p=s.to_pitch(time_step=.005);a=A[m.start()]
        T=np.arange(a,A[m.start()+2]+.03,.005);mx=max(I.get_value(y) for y in T);v=[y for y in T if p.get_value_at_time(y)>0 and I.get_value(y)>mx-9 and F.get_value_at_time(1,y)>450]
        if not v or v[-1]-v[0]<.1: continue
        c=(v[0]+v[-1])/2;T0=1/p.get_value_at_time(c);n=int(round((v[-1]-v[0]+.005-mq)/T0));w=int(T0*R);i=int((c-n*T0/2)*R)
        # улаш нуқтаси: икки томондаги тўлқин энг ўхшаш жой
        k=max(range(int((n-.5)*T0*R),int((n+.5)*T0*R)),key=lambda k:float(np.corrcoef(x[i:i+w],x[i+k:i+k+w])[0,1]));r=np.linspace(0,1,w)
        o=float(np.corrcoef(x[i:i+w],x[i+k:i+k+w])[0,1]);x=np.concatenate([x[:i],x[i:i+w]*(1-r)+x[i+k:i+k+w]*r,x[i+k+w:]]);g=k/R
        for L in (A,B):
            for j,y in enumerate(L): L[j]=round(y if y<i/R else max(i/R,y-g),3)
        print('   «а» қисқарди:',round(1000*g),'мс, тўлқин ўхшашлиги',round(o,3))
    d['audio_base64']=base64.b64encode(subprocess.run(["ffmpeg","-v","error","-f","f32le","-ar",str(R),"-ac","1","-i","-","-b:a","192k","-f","mp3","-"],input=x.astype('<f4').tobytes(),capture_output=True,check=True).stdout).decode();json.dump(d,open(f,'w'),ensure_ascii=False)
# f1 даги гапнинг боши (c1 гача) + f2 нинг давоми (c2 дан) → chiq: икки гап бир хил бошланса, тўғри ўқилган бошини иккинчисига улайди. Улаш жойи — сўзлар орасидаги энг жим нуқта
def ula(f1,c1,f2,c2,chiq,txt,tan=.3):
    import numpy as np
    R=44100;Y=[]
    for f in (f1,f2):
        d=json.load(open(f));Y.append((d['alignment'],np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i","pipe:0","-ac","1","-ar",str(R),"-f","f32le","-"],input=base64.b64decode(d['audio_base64']),capture_output=True,check=True).stdout,dtype='<f4')))
    K='character_start_times_seconds';E='character_end_times_seconds';(A,x),(B,y)=Y;i=''.join(A['characters']).index(c1)+len(c1);j=''.join(B['characters']).index(c2)
    rms=lambda v:float(np.sqrt((v[np.abs(v)>.01]**2).mean()))
    def jim(v,a,b):   # [a,b] даги энг жим 20 мс нинг ўртаси
        w=int(.02*R);T=range(int(a*R),max(int(a*R)+1,int(b*R)-w),220);return (min(T,key=lambda k:float((v[k:k+w]**2).sum()))+w//2)/R
    p=jim(x,A[E][i-1]-.02,A[K][i+1]+.05);q=jim(y,B[E][j-3]-.02,B[K][j]+.02)
    n=int(.008*R);u=x[:int(p*R)].copy();v=y[int(q*R):].copy()*(rms(x[:int(p*R)])/rms(y));u[-n:]*=np.linspace(1,0,n);v[:n]*=np.linspace(0,1,n)
    # тўхташ tan с бўлиши учун орасига жимлик қўшилади
    j2=max(0,tan-(p-A[E][i-1])-(B[K][j]-q));z=np.concatenate([u,np.zeros(int(j2*R),'<f4'),v]);g=p+j2-q;C=A['characters'][:i]+[',',' ']+B['characters'][j:]
    al={'characters':C,K:A[K][:i]+[round(p,3),round(p,3)]+[round(t+g,3) for t in B[K][j:]],E:A[E][:i]+[round(p,3),round(p+j2,3)]+[round(t+g,3) for t in B[E][j:]]};assert ''.join(C)==txt,''.join(C)
    json.dump({'audio_base64':base64.b64encode(subprocess.run(["ffmpeg","-v","error","-f","f32le","-ar",str(R),"-ac","1","-i","-","-b:a","192k","-f","mp3","-"],input=np.clip(z,-1,1).astype('<f4').tobytes(),capture_output=True,check=True).stdout).decode(),'alignment':al},open(chiq,'w'),ensure_ascii=False);print('уланди:',round(p,2),'+',round(j2,2),'+',round(q,2))
def one(j):
    k,t=j;f=fn(k,t)
    if os.path.exists(f): return 0
    for g in glob.glob(os.path.join(P,'..','dars-*','ovoz',os.path.basename(f))): shutil.copy(g,f);print('тайёр',t[:50]);return 0   # айнан шу гап олдинги дарсда ёзилган
    if say(t)==t: return yoz(k,t,f)
    V=[];c=0
    for n in range(1+URUG,BET+1+URUG):
        v=f'{f}.{n}';c+=yoz(k,t,v,n)
        if os.path.exists(v): q=izo(v);z=shov(v);V.append((sum(max(0,x-1650) for x in q)+5*sum(max(0,x-45) for x in z),n,v,q+z))
        if V and min(V)[0]==0: break
    if V: V.sort();print('«ı»',t[:40],V[0][3],f'({len(V)} марта)',flush=True);os.rename(V[0][2],f);'maf-ʼuul' in say(t).lower() and qisq(f);[os.remove(v[2]) for v in V[1:]]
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
    if os.environ.get('HISOB'):   # ёздирмайди, фақат сарфини чиқаради (битта белгига .45 кредит; «ı» ли гап BET мартагача ўқитилади)
        Y=[t for k,t in J if not glob.glob(os.path.join(P,'..','dars-*','ovoz',os.path.basename(fn(k,t))))];a=.45*sum(len(say(t)) for t in Y);print('янги',len(Y),'кредит ≈',round(a),'–',round(.45*sum(len(say(t))*(BET if say(t)!=t else 1) for t in Y)));sys.exit()
    with ThreadPoolExecutor(int(os.environ.get('OQIM','3'))) as ex: print('сарфланди',sum(ex.map(one,J)))

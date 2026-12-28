# «сўз: эъроб» қаторлари: тўхташ фақат керакли жойда (BL) бўлсин. DARS=dars-01-irob NT=4 python3 irob_ar.py
# Ҳар эъроб NT марта ўқитилади, тўхташлардан бўлакларга ажратилади, ҳар бўлакнинг ичида ортиқча тўхташи йўқ, энг текиси олинади
# ва бўлаклар бир хил тўхташ (TX) билан уланади. Бир хил бўлак («وَالْفَاعِلُ …») бошқа эъробдан ҳам олинади. tanlov.json да «B…» билан бошланади.
import re,json,os,sys,base64,subprocess,hashlib,math
from concurrent.futures import ThreadPoolExecutor,ProcessPoolExecutor
import numpy as np,parselmouth
from ovoz_uz import S,P
import ovoz_ar as O
TX=.32
# шу сўзлардан ОЛДИН тўхталади. «مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ | الضَّمَّةُ», «وَالْفَاعِلُ | ضَمِيرٌ», «خَبَرٌ | مُقَدَّمٌ» каби жойда эса ҳеч қачон тўхталмайди
BL=r'(?<!وَالْجُمْلَةُ) (?=وَعَلَامَةُ |فِي مَحَلِّ |وَحُرِّكَ |وَالْفَاعِلُ |تَقْدِيرُهُ |مُتَعَلِّقٌ |خَبَرٌ مُقَدَّمٌ|لَا مَحَلَّ |وَهُوَ مُضَافٌ|وَهُوَ مَمْنُوعٌ|وَزِيَادَةِ |لِتَجَرُّدِهِ |وَالْجُمْلَةُ فِي |وَالْجَارُّ |وَالْكَافُ |مُتَعَلِّقَانِ |بَدَلٌ مِنَ |خَبَرٍ لِمُبْتَدَإٍ )|(?<=هَذِهِ) (?=مَرْفُوعٌ)|(?<=أَوْ هَذَا) (?=مَرْفُوعٌ)|(?<=تَقْدِيرُهُ يَقْرَأُ) (?=مَرْفُوعٌ)|(?<=مُبْتَدَأٌ) (?=وَالْجُمْلَةُ )'
# ўқитилиши (экрандаги ёзув ўзгармайди; сўзлар сони бир хил бўлсин): ортиқча тўхташ ва хато талаффузни тузатади
OQ={'بِالْكَسْرِ لِالْتِقَاءِ السَّاكِنَيْنِ':'بالكسرِ لِالتِقاءِ الساكنين','مُسْتَتِرٌ وُجُوبًا':'مُسْتَتِرُ وُّجُوبًا','الْمَكَانِيَّةِ':'الْمَكَاانِيَّةِ'}
def oq(x):
    for a,b in OQ.items(): x=x.replace(a,b)
    return x
def bol(t):   # [бош сўз, бўлак, бўлак…] — асл ёзувда
    h,b=t.split(': ',1) if ': ' in t else ('',t);return ([h+':'] if h else [])+re.split(BL,b.replace('،',''))
def ayt(k,i,n):   # i-бўлакнинг ўқитилиши
    if k.endswith(':'): h=k[:-1];return h if h in O.AMR else O.full(h).rstrip('.')
    if i==n-1: return O.full(oq(k))
    k=oq(k);return k[:-1]+{'ٌ':'ُنْ','ٍ':'ِنْ'}[k[-1]] if k[-1] in 'ٌٍ' else k
def matn(t): k=bol(t);return '، '.join(ayt(x,i,len(k)) for i,x in enumerate(k))
def tahlil(j):
    t,s,w=j;d=json.load(open(w[:-4]+'.json'))['alignment'];C=''.join(d['characters']);A=d['character_start_times_seconds'];Z=d['character_end_times_seconds']
    q=parselmouth.Sound(w);I=q.to_intensity(time_step=.005);xs=I.xs();v=I.values[0];mx=v.max();p=q.to_pitch(time_step=.01)
    W=[(m[0],A[m.start()],Z[m.end()-1]) for m in re.finditer(r'\S+',C)];n=len(W);end=[i for i in range(n-1) if W[i][0].endswith('،')];lo=v<mx-30;pa={};ich={};i=0
    while i<len(lo):
        if not lo[i]: i+=1;continue
        j2=i
        while j2<len(lo) and lo[j2]: j2+=1
        if i>0 and j2<len(lo) and xs[j2]-xs[i]>=.06:
            a,b=xs[i],xs[j2];k=min(range(n-1),key=lambda k:abs((W[k][2]+W[k+1][1])/2-(a+b)/2));D=pa if k in end else ich
            if k not in D or D[k][1]-D[k][0]<b-a: D[k]=(a,b)
        i=j2
    ld=xs[~lo];r=[];f=0
    for e in end+[n-1]:
        a=max(0,ld[0]-.04) if f==0 else pa[f-1][1]-.03 if f-1 in pa else None;b=ld[-1]+.1 if e==n-1 else pa[e][0]+.06 if e in pa else None
        if a is None or b is None or b-a<.2: r.append(None)
        else:
            F=[y for y in (p.get_value_at_time(x) for x in np.arange(a,b,.02)) if y>0];y=v[(xs>=a)&(xs<=b)]
            qo=0   # «لِالتِقاءِ»: «қо» очиқ чиқсин (F1 620 Гц дан), акс ҳолда «қу» эшитилади
            for x,s1,s2 in W[f:e+1]:
                if 'لتِقا' in x: G=q.to_formant_burg(time_step=.01,maximum_formant=5000);u=[G.get_value_at_time(1,y) for y in np.arange(s1,s2+.05,.01) if p.get_value_at_time(y)>0 and I.get_value(y)>mx-14 and 900<G.get_value_at_time(2,y)<1350];qo=max(0,620-(np.percentile(u,80) if len(u)>4 else 300))/100
            r.append(dict(qo=qo,w=w,a=a,b=min(b,q.duration),tx=sum(max(0,ich[k][1]-ich[k][0]-.08) for k in ich if f<=k<e),f0=float(np.median(F)) if F else 1,db=float(np.percentile(y,90)),
              al=[(x,s1-a,s2-a) for x,s1,s2 in W[f:e+1]],hz=(b-a)/len(re.sub('[^\u0621-\u064a]','',' '.join(x[0] for x in W[f:e+1])))))
        f=e+1
    return t,s,O.score(w,O.kind(t))[0],r
def yig(t,K,f):   # бўлакларни улаб, ovoz/ га ёзади; ҳарф вақтлари сўз бўйича тақсимланади
    SR=44100;pcm=[];T=0;ch=[];st=[];en=[];m=max(k['db'] for k in K)
    for i,k in enumerate(K):
        r=subprocess.run(['ffmpeg','-v','error','-i','pipe:0','-ar',str(SR),'-ac','1','-f','f32le','-'],input=base64.b64decode(json.load(open(k['w'][:-4]+'.json'))['audio_base64']),capture_output=True,check=True).stdout
        x=np.frombuffer(r,dtype='<f4')[int(k['a']*SR):int(k['b']*SR)].copy();x*=10**((m-k['db'])/20)
        n=int(.012*SR);x[:n]*=np.linspace(0,1,n);n=int(.04*SR);x[-n:]*=np.linspace(1,0,n)
        if i: pcm.append(np.zeros(int(TX*SR),dtype='f4'));T+=int(TX*SR)/SR
        for w,a,b in k['al']:
            if ch: ch.append(' ');st.append(en[-1]);en.append(max(en[-1],T+a))
            a,b=max(0,a),max(a+.01,b)
            for c,y in enumerate(w): ch.append(y);st.append(T+a+(b-a)*c/len(w));en.append(T+a+(b-a)*(c+1)/len(w))
        pcm.append(x);T+=len(x)/SR
    x=np.concatenate(pcm);x=x/max(1,abs(x).max()/.98)
    a=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','128k','-f','mp3','-'],input=x.astype('<f4').tobytes(),capture_output=True,check=True).stdout
    json.dump(dict(audio_base64=base64.b64encode(a).decode(),alignment=dict(characters=ch,character_start_times_seconds=[round(y,3) for y in st],character_end_times_seconds=[round(y,3) for y in en])),open(f,'w'),ensure_ascii=False)
if __name__=='__main__':
    os.makedirs(O.X,exist_ok=True);N=json.load(open(P+'tanlov.json')) if os.path.exists(P+'tanlov.json') else {}
    T=[t for t in dict.fromkeys(t for _,k,t,_ in S if k=='A') if len(bol(t))>1];NT=int(os.environ.get('NT','4'));s0=int(os.environ.get('SEED','41'));M=O.MODELS['v2']
    U=T if os.environ.get('HAMMA') else [t for t in T if not N.get(t,'').startswith('B')]
    J=[(t,s) for t in U for s in range(s0,s0+NT)]
    with ThreadPoolExecutor(5) as e: R=list(e.map(lambda j:O.gen(os.environ.get('OVOZ','hanafi'),M[0],matn(j[0]),seed=j[1],**M[1]),J))
    with ProcessPoolExecutor(4) as e: H=list(e.map(tahlil,[(t,s,r[0]) for (t,s),r in zip(J,R) if r],chunksize=4))
    B={}   # бўлак матни+ўрни → вариантлар
    for t,s,sc,r in H:
        k=bol(t);[B.setdefault((x,i==len(k)-1),[]).append(dict(c,sc=sc if i==len(k)-1 else 0,t=t)) for i,(x,c) in enumerate(zip(k,r)) if c]
    for t in U:
        k=bol(t);best=[]
        for i,x in enumerate(k):
            c=B.get((x,i==len(k)-1),[]);md=np.median([y['hz'] for y in c]) if c else 0
            c=sorted(c,key=lambda y:12*y['tx']+2*y['qo']+3*abs(math.log2(y['f0']/112))+2*abs(math.log2(y['hz']/md))-.5*min(y['sc'],1.5)+(.15 if y['t']!=t else 0));best.append(c[0] if c else None)
        if None in best: print('ЕТИШМАДИ',t[:40],[x for x,y in zip(k,best) if not y]);continue
        f='B'+hashlib.md5((t+''.join(f"{y['w']}{y['a']}" for y in best)).encode()).hexdigest()[:12]+'.json';yig(t,best,P+'ovoz/'+f);N[t]=f
        print(t[:24],'ортиқча тўхташ',[round(y['tx'],2) for y in best],'Гц',[round(y['f0']) for y in best],*[('қо',round(y['qo'],2)) for y in best if y['qo']])
    json.dump(N,open(P+'tanlov.json','w'),ensure_ascii=False,indent=1)

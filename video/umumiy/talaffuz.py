# Арабча бўлакнинг талаффузини ўлчайди: ҳар унлининг товуши (а/и/у) ва узунлиги (чўзиқ/қисқа), гап охиридаги оҳанг ва сўниш.
# DARS=dars-02 python3 talaffuz.py — tanlov.json даги ҳамма ибора бўйича ҳисобот. Керак: numpy, praat-parselmouth, ffmpeg
import re,os,sys,json,base64,subprocess,math
import numpy as np,parselmouth
H='ًٌٍَُِّْٰ'
def unli(C):
    """Ёзувдаги унлилар: [(боши, охири, товуш, чўзиқми, охиргими)] — ҳарф рақамлари"""
    C=list(C);n=len(C);o=[];i=0
    nx=lambda j:next((k for k in range(j,n) if C[k] not in 'ّ'),n)
    while i<n:
        c=C[i]
        if c in 'َُِ':
            v={'َ':'a','ُ':'u','ِ':'i'}[c];j=nx(i+1);L=0;e=i
            if j<n and C[j]=='ٰ': L=1;e=j
            elif j<n and ((v=='a' and C[j] in 'اى') or (v=='u' and C[j]=='و') or (v=='i' and C[j]=='ي')):
                k=j+1
                if k>=n or C[k] not in H: L=1;e=j
            t=''.join(C[e+1:]).lstrip('ّ')
            if L and re.match(r'\s+ا',t): L=0   # кейинги сўз ҳамзаи васлли: чўзиқ қисқаради
            w=''.join(C[max(0,i-6):i+1])
            if re.search(r'(لّ|ل)َّ?$',w) and re.match(r'ه(ِ|ُ|َ)',t) and 'الل' in ''.join(C[max(0,i-5):i]): L=1   # Аллоҳ
            o.append((i,e,v,L,not re.search('[ء-ي]',t)))
            i=e+1;continue
        if c in 'ًٌٍ':
            o.append((i,i,{'ً':'a','ٌ':'u','ٍ':'i'}[c],0,False))
        i+=1
    return o
def och(f):
    d=json.load(open(f));w=f+'.wav'
    if not os.path.exists(w): subprocess.run(["ffmpeg","-v","error","-y","-i","pipe:0","-ac","1","-ar","22050",w],input=base64.b64decode(d['audio_base64']),check=True)
    return parselmouth.Sound(w),d['alignment']
def mos(v,f1,f2,cz=0):   # 0 — тўғри, катта — хато. Hanafi овозининг ўлчовлари
    if v=='a': return max(0,430-f1)/100+(max(0,1250-f2)/150 if cz else 0)   # чўзиқ «а» «о/у» га ўхшамасин («усмуну»)
    if v=='i': return max(0,f1-480)/100+max(0,1550-f2)/250
    return max(0,f1-520)/100+max(0,f2-1500)/250
def olch(f,xom=False):
    s,al=och(f);C=al['characters'];A=al['character_start_times_seconds'];B=al['character_end_times_seconds']
    F=s.to_formant_burg(time_step=.005,maximum_formant=5000);I=s.to_intensity(time_step=.005);p=s.to_pitch(time_step=.005,pitch_floor=60,pitch_ceiling=300)
    xs=np.array(I.xs());v=I.values[0];mx=v.max();end=xs[v>mx-25][-1];U=[]
    for i,e,k,L,O in unli(C):
        a,b=A[i],B[e]
        if O: b=max(b,min(end,a+.6)) if C[-1] in '.؟' else b
        if O: b=min(b,end)
        T=[t for t in np.arange(a+(b-a)*.25,b-(b-a)*.15,.005) if I.get_value(t)>mx-28]
        if not T: U.append((k,L,O,0,0,0,9));continue
        f1,f2=[float(np.nanmedian([F.get_value_at_time(n,t) for t in T])) for n in(1,2)]
        U.append((k,L,O,int(1000*(b-a)),int(f1) if f1==f1 else 0,int(f2) if f2==f2 else 0,round(mos(k,f1,f2,L),2) if f1==f1 and f2==f2 else 5))
    F0=[(t,p.get_value_at_time(t)) for t in np.arange(0,end,.01)];F0=[(t,y) for t,y in F0 if y==y];med=float(np.median([y for _,y in F0])) if F0 else 0
    q=[y for t,y in F0 if t>end-.28];tail=[y for t,y in F0 if t>end-.09]
    st=12*math.log2(np.median(tail)/med) if tail and med else 9;sl=12*math.log2(np.median(q[-6:])/np.median(q[:6])) if len(q)>=12 else 0
    qs=[u[3] for u in U if not u[1] and not u[2]];q0=float(np.median(qs)) if qs else 75.
    cz=[round(u[3]/max(q0,45),2) for u in U if u[1] and not u[2]]
    hx=[t for t,y in zip(xs,v) if y>mx-10][-1];son=end-hx   # охирги баланд нуқтадан жимгача: сўниш
    ox=9.
    if U and U[-1][2]:   # охирги ҳаракат эшитиляптими: гап сўнишидан олдинги 130 мс да шу унлининг товуши бўлсин
        g=[(F.get_value_at_time(1,t),F.get_value_at_time(2,t)) for t in np.arange(end-.13,end-.01,.01)]
        ox=min([mos(U[-1][0],a,b)+(max(0,1700-b)/250 if U[-1][0]=='i' else 0) for a,b in g if a==a and b==b] or [9.])
    r=dict(harakat=round(ox,2),U=U,med=int(med),oxir=round(st,1),ohang=round(sl,1),qisqa=int(q0),chuziq=cz,oxirgi=next((u[3] for u in U[::-1] if u[2]),0),sonish=int(1000*son),uz=round(end,2))
    r['jarima']=round(sum(min(3,u[6])*2 for u in U if not u[2])+(min(ox,3)*3 if U and U[-1][2] else 0)+sum(max(0,1.6-c)*2.5 for c in cz)+min(4,max(0,st+1))*.8+min(4,max(0,sl))*.6+max(0,r['oxirgi']-(230))/60+sum(max(0,u[3]-1.7*max(q0,55))/40 for u in U if not u[1] and not u[2]),2)
    return r
def qator(r): return ' '.join(f"{'!' if u[6]>.6 else ''}{u[0]}{':' if u[1] else ''}{'#' if u[2] else ''}{u[3]}({u[4]}/{u[5]})" for u in r['U'])
if __name__=='__main__':
    from ovoz_uz import P
    N=json.load(open(P+'tanlov.json'))
    import shutil,tempfile;T=tempfile.mkdtemp()
    for t,f in N.items():
        shutil.copy(P+'ovoz/'+f,T);r=olch(T+'/'+f);print(f"{r['jarima']:6} {t}  охири {r['oxir']} оҳанг {r['ohang']} чўзиқ/қисқа {r['chuziq']} охирги {r['oxirgi']} сўниш {r['sonish']}\n       {qator(r)}")

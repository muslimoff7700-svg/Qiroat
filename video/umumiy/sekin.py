# Тез айтилган бўлакларни секинлатади (товуш баландлиги ўзгармайди, PSOLA) ва гаплар орасини кенгайтиради.
# dars-NN/tezlik.json бўлса ишлайди: {"max": бир сонияда энг кўпи неча бўғин, "gap": гаплар орасидаги энг кам жимлик (с), "qosh": {"гап:бўлак": қўшимча жимлик}}
# "qosh" ни umumiy/tanaffus.js ўзи ёзади: қўл ёзиб улгуриши учун
import re,array
V='аеёиоуэюяў';SON=r'[.?!]»?\s+(?=[«А-ЯЁЎҚҒҲ])'
AR=r'(،| –) (?=\S)'   # арабча рўйхат ва савол-жавоб
def chok(t): return [m.end() for m in re.finditer(SON if re.search('[а-яё]',t,re.I) else AR,t)]   # янги гап бошланадиган ўринлар
def sekin(a,c,t,SR,mx,gap):
    if not mx and not gap: return a,c,1   # овоз ўз ҳолида
    mx=mx or 99
    import numpy as np,parselmouth
    from parselmouth.praat import call
    x=np.array(a,dtype=float)/32768;T=len(x)/SR;W=[(m.start(),m.end()) for m in re.finditer(r'[^\s—]+',t)];st=[c[i] for i,_ in W]+[T]
    n=[sum(z in V for z in t[i:j].lower()) for i,j in W];F=[1.]*len(W)
    for i in range(len(W)):
        for j in range(i+1,len(W)+1):
            d=st[j]-st[i]
            if d>=1.1:
                r=sum(n[i:j])/d
                if r>mx:
                    for k in range(i,j): F[k]=max(F[k],min(1.5,r/mx))
                break
    if max(F)>1.02:
        s=parselmouth.Sound(x,SR);M=call(s,'To Manipulation',.01,65,400);D=call('Create DurationTier','d',0,T)
        for i,f in enumerate(F):
            call(D,'Add point',max(0,min(T,st[i]+.012)),f);call(D,'Add point',max(0,min(T,st[i+1]-.012)),f)
        call([D,M],'Replace duration tier');y=call(M,'Get resynthesis (overlap-add)').values[0]
        g=np.linspace(0,T,int(T*500)+1);f=np.interp(g,*zip(*sorted([(st[i]+.012,F[i]) for i in range(len(F))]+[(st[i+1]-.012,F[i]) for i in range(len(F))])));G=np.concatenate([[0],np.cumsum((f[1:]+f[:-1])/2*np.diff(g))]);G*=len(y)/SR/G[-1]
        c=[float(np.interp(z,g,G)) for z in c];x=y
    w=int(.02*SR)
    for q in chok(t) if gap else []:
        b=c[q];a0=int(max(0,b-.7)*SR);e=np.array([np.abs(x[k:k+w]).max() for k in range(a0,int(b*SR)+w,w//2)]);z=e<.012   # гаплар орасидаги жимлик
        k=len(z)-1
        while k>0 and not z[k]: k-=1
        h=k
        while h>0 and z[h-1]: h-=1
        bor=(k-h)*w/2/SR;yo=max(0,gap-bor);m=a0+(h+k)*w//4+w//2;r=int(.006*SR)
        if not z.any(): m=a0+int(e.argmin())*w//2+w//2
        u=x[:m].copy();v=x[m:].copy();u[-r:]*=np.linspace(1,0,r);v[:r]*=np.linspace(0,1,r);x=np.concatenate([u,np.zeros(int(yo*SR)),v]);c=c[:q]+[max(z2,m/SR)+int(yo*SR)/SR for z2 in c[q:]]
    return array.array('h',np.clip(x*32768,-32700,32700).astype('<i2').tobytes()),[round(z,3) for z in c],max(F)
def qosh(a,c,t,SR,X):   # X: {бўлак рақами: сония} — гаплар орасига жимлик; кесиладиган жой — орадаги энг жим нуқта
    import numpy as np
    for n,q in enumerate(chok(t)):
        s=X.get(n,0)
        if not s: continue
        x=np.frombuffer(a.tobytes(),'<i2').astype(float);w=int(.02*SR);b=c[q];R=range(max(0,int((b-.45)*SR)),int((b+.01)*SR),w//4);e=np.array([np.abs(x[k:k+w]).max() for k in R]);J=np.flatnonzero(e<=max(60,e.min()*1.5));G=np.split(J,np.flatnonzero(np.diff(J)>1)+1);g=max(G,key=len);m=R[int(g[len(g)//2])]+w//2;print('   танаффус',s,'с; кесилган жой баландлиги',int(e.min()),'жимлик',round(len(g)*w/4/SR,2),t[max(0,q-16):q+10]) if e.min()>300 or len(g)<4 else 0
        r=int(.006*SR);u=x[:m].copy();v=x[m:].copy();u[-r:]*=np.linspace(1,0,r);v[:r]*=np.linspace(0,1,r);z=int(s*SR)
        a=array.array('h',np.concatenate([u,np.zeros(z),v]).astype('<i2').tobytes());c=c[:q]+[round(max(y,m/SR)+z/SR,3) for y in c[q:]]
    return a,c

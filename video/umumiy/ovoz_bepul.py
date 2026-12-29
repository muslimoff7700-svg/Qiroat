# Бепул овоз (ElevenLabs кредити кетмайди): моделлар шу компьютернинг ўзида ишлайди.
#   ўзбекча — Meta MMS (facebook/mms-tts-uzb-script_cyrillic, CC-BY-NC 4.0: фақат нотижорат мақсадда)
#   арабча  — Piper ar_JO-clartts-medium (CC-BY 4.0: ClArTTS), ҳаракатларни тўлиқ ўқийди
# MODEL=<моделлар папкаси> DARS=dars-01-sarf python3 ovoz_bepul.py → chiqish/ovoz.raw, chiqish/vaqt.json
import re,json,os,sys,numpy as np,torch
from transformers import VitsModel,AutoTokenizer
from piper import PiperVoice,SynthesisConfig
from scipy.signal import resample_poly
H=os.path.dirname(os.path.abspath(__file__));P=os.path.join(H,'..',os.environ['DARS'],'');MD=os.environ['MODEL'];SR=44100;FPS=25;torch.set_num_threads(2)
M=os.path.join(MD,'mms-tts-uzb-script_cyrillic');tk=AutoTokenizer.from_pretrained(M);uz=VitsModel.from_pretrained(M);uz.speaking_rate=.92;uz.noise_scale=.5;uz.noise_scale_duration=.6
ar=PiperVoice.load(os.path.join(MD,'clartts.onnx'))
S=[];sec=0
for l in open(P+'ssenariy.txt'):
    l=l.strip()
    if re.match(r'^\d+\. ',l): sec+=1
    m=re.match(r'^([ДЖ]): (.*?)(?:\s+\[танаффус (\d+) с\])?$',l)
    if m: S.append((sec,'U' if m[1]=='Д' else 'A',m[2],float(m[3]) if m[3] else (.45 if m[1]=='Д' else .7)))
def jim(x,sr,ms=60,th=.03):   # жим жойлар: [(боши, охири)] намуналарда
    W=sr//100;e=np.array([np.sqrt((x[i:i+W]**2).mean()) for i in range(0,len(x)-W+1,W)]);e=e/e.max();q=[];s=None
    for i,v in enumerate([*(e<th),False]):
        if v and s is None: s=i
        elif not v and s is not None:
            if (i-s)*10>=ms: q.append((s*W,i*W))
            s=None
    return q
def tekis(x,sr):   # икки четини кесиш, силлиқ бошлаш/тугатиш, баландлигини тенглаш
    W=sr//100;e=np.array([np.sqrt((x[i:i+W]**2).mean()) for i in range(0,len(x)-W+1,W)]);k=np.where(e>e.max()*.02)[0];x=x[max(0,k[0]*W-int(.03*sr)):min(len(x),(k[-1]+1)*W+int(.09*sr))].copy()
    n=int(.012*sr);x[:n]*=np.linspace(0,1,n);n=int(.06*sr);x[-n:]*=np.linspace(1,0,n);r=np.sqrt((x[np.abs(x)>np.abs(x).max()*.05]**2).mean());return x*min(.13/r,.95/np.abs(x).max())
def gapU(g,urug=range(6)):   # битта гап → (овоз, ҳар ҳарфнинг вақти)
    B=[b for b in re.split(r'(?:,|—|:|;)\s*',g) if re.search(r'\w',b)];t=' — '.join(re.sub(r'\s+',' ',re.sub(r'[^\w ]',' ',b)).strip() for b in B).lower();c=[]
    for s in urug:
        torch.manual_seed(s)
        with torch.no_grad(): x=uz(**tk(t,return_tensors='pt')).waveform[0].numpy()
        x=tekis(x,16000);J=[j for j in jim(x,16000,130) if j[0]>800 and j[1]<len(x)-1600];c.append((abs(len(J)-len(B)+1),len(x),s,x,J))
    c.sort(key=lambda z:z[1]);md=c[len(c)//2][1];n,_,s,x,J=min(c,key=lambda z:(z[0],abs(z[1]-md)))
    # тўхташларни меъёрга келтириш: 0,3 с дан ошмасин
    o=[];p=0;cut=[];mx=int(.3*16000)
    for a,b in J:
        if b-a>mx: m=(a+mx//2,b-mx//2);o.append(x[p:m[0]]);p=m[1];cut.append(m)
    o.append(x[p:]);sh=lambda i:(i-sum(min(i,b)-a for a,b in cut if i>a))/16000
    y=np.concatenate(o);L=[0]*len(g);D=len(y)/16000
    if n==0 and J: ed=[0]+[sh((a+b)//2) for a,b in J]+[D]
    else: q=[len(b) for b in B];ed=[D*sum(q[:i])/sum(q) for i in range(len(q)+1)]
    pos=0
    for i,b in enumerate(B):
        k=g.index(b,pos);e=g.index(B[i+1],k+len(b)) if i+1<len(B) else len(g)
        for j in range(pos,e): L[j]=ed[i]+(ed[i+1]-ed[i])*max(0,min(1,(j-k)/max(1,e-k)))
        pos=e
    return resample_poly(y,441,160),L,n
FX=[('ðˈu.ː','ðˤˈuː'),('ðu.ː','ðˤuː')]   # espeak: ظ
def sozA(w,n=7):
    ph=sum(ar.phonemize(w+'.'),[]);s=''.join(ph)
    for a,b in FX: s=s.replace(a,b)
    I=ar.phonemes_to_ids(list(s));c=[]
    for _ in range(n): c.append(tekis(np.asarray(ar.phoneme_ids_to_audio(I,SynthesisConfig(length_scale=1.18,noise_scale=.4,noise_w_scale=.25)),dtype=np.float32).reshape(-1),22050))
    c.sort(key=len);return resample_poly(c[n//2],2,1),s
if __name__=='__main__':
  ev=[];pcm=[];T=0;bad=[]
  for i,(s,k,t,p) in enumerate(S):
      if i+1==len(S): p=3
      elif S[i+1][0]!=s: p=max(p,1.3)
      X=[];c=[0]*len(t);d=0
      if k=='U':
          for m in re.finditer(r'[^.!?]+[.!?»]*\s*',t):
              y,L,n=gapU(m[0]);
              if n: bad.append(m[0].strip())
              if X: z=np.zeros(int(.36*SR));X.append(z);d+=len(z)/SR
              for j,v in enumerate(L): c[m.start()+j]=round(d+v,3)
              X.append(y);d+=len(y)/SR
      else:
          for m in re.finditer(r'[^،]+(?:،\s*)?',t):
              w=m[0].strip(' ،');y,ph=sozA(w);print(w,ph,round(len(y)/SR,2))
              if X: z=np.zeros(int(.38*SR));X.append(z);d+=len(z)/SR
              for j in range(len(m[0])): c[m.start()+j]=round(d+len(y)/SR*min(1,j/len(w)),3)
              X.append(y);d+=len(y)/SR
      a=np.concatenate(X);tot=round(max(d+p,1.9 if k=='A' else 0)*FPS)/FPS;b=np.zeros(round(tot*SR));b[:len(a)]=a[:len(b)];ev.append(dict(s=s,k=k,t=t,st=round(T,3),d=round(d,3),e=round(T+tot,3),c=c));pcm.append(b);T+=tot
  os.makedirs(P+'chiqish',exist_ok=True);json.dump(ev,open(P+'chiqish/vaqt.json','w'),ensure_ascii=False)
  (np.concatenate(pcm)*32000).clip(-32700,32700).astype('<i2').tofile(P+'chiqish/ovoz.raw');print(len(ev),round(T,1),'тўхташи мос келмаган:',bad)

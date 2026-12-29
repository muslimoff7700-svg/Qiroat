# Бепул овозни эшитиб текшириш (Whisper) ва хира чиққан гап ёки сўзни қайта айттириш. Вақт ўзгармайди: видеони қайта чизиш керак эмас.
# MODEL=… DARS=dars-01-sarf python3 ovoz_tekshir.py U|A   (U — navai-uz/whisper-small-uzbek, A — openai/whisper-small) → ovoz-U.json / ovoz-A.json; кейин … ovoz_tekshir.py qoy → ovoz.raw
import sys,re,json,os,difflib,numpy as np,unicodedata
K=sys.argv[1];P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..',os.environ['DARS'],'chiqish','');SR=44100
A=np.fromfile(P+'ovoz.raw','<i2').astype(np.float32)/32000
if K=='qoy':
    for k in 'UA':
        for i,(st,room,f) in enumerate(json.load(open(P+f'ovoz-{k}.json'))):
            y=np.load(P+f);s=int(st*SR);A[s:s+int(room*SR)]=0;A[s:s+len(y)]=y
    (A*32000).clip(-32700,32700).astype('<i2').tofile(P+'ovoz.raw');sys.exit()
import torch
from ovoz_bepul import gapU,sozA,MD
from scipy.signal import resample_poly
from transformers import WhisperProcessor,WhisperForConditionalGeneration as W
M=os.path.join(MD,'whisper-small-uzbek' if K=='U' else 'whisper-small');pr=WhisperProcessor.from_pretrained(M);m=W.from_pretrained(M).eval()
LT=dict(zip('абвгдеёжзийклмнопрстуфхчшъэюяўқғҳ','a b v g d e yo j z i y k l m n o p r s t u f x ch sh _ e yu ya o q g h'.split()));LT['ъ']=''
def nrm(t):
    t=unicodedata.normalize('NFC',t.lower())
    if K=='A': return re.sub(r'[^ء-ي]','',re.sub('[ًٌٍَُِّْ]','',t)).replace('أ','ا')
    return re.sub(r'[^a-z]','',''.join(LT.get(c,c) for c in t)).replace('x','h')
def esh(X):
    f=pr([np.concatenate([np.zeros(4800),resample_poly(x,160,441),np.zeros(4800)]) for x in X],sampling_rate=16000,return_tensors='pt').input_features
    with torch.no_grad(): return [t.strip() for t in pr.batch_decode(m.generate(f,language='uz' if K=='U' else 'ar',task='transcribe',max_new_tokens=80),skip_special_tokens=True)]
bal=lambda a,b:difflib.SequenceMatcher(None,nrm(a),nrm(b)).ratio()
I=[]
for e in json.load(open(P+'vaqt.json')):
    if e['k']!=K: continue
    q=list(re.finditer(r'[^.!?]+[.!?»]*\s*' if K=='U' else r'[^،]+(?:،\s*)?',e['t']));b=[e['st']+e['c'][x.start()] for x in q]+[e['e']]
    for i,x in enumerate(q): I.append((x[0].strip(' ،'),b[i],b[i+1]-b[i]-(.08 if i+1<len(q) else .15)))
out=[]
for i in range(0,len(I),8):
    B=I[i:i+8];T=esh([A[int(s*SR):int((s+r)*SR)] for _,s,r in B])
    for (g,s,r),t in zip(B,T):
        v=bal(g,t);z=(v,t,None)
        if v<.86:
            C=[gapU(g,range(k,k+1))[0] for k in range(10,16)] if K=='U' else [sozA(g,1)[0] for _ in range(8)];C=[c for c in C if len(c)<r*SR]
            if C:
                for c,u in zip(C,esh(C)):
                    if bal(g,u)>z[0]+.02: z=(bal(g,u),u,c)
            print(f'{v:.2f}→{z[0]:.2f} | {g} | {t} → {z[1] if z[2] is not None else "ўзи қолди"}',flush=True)
            if z[2] is not None: f=f'yangi-{K}-{len(out)}.npy';np.save(P+f,z[2].astype(np.float32));out.append((s,r,f))
json.dump(out,open(P+f'ovoz-{K}.json','w'));print('жами',len(I),'алмашди',len(out),flush=True)

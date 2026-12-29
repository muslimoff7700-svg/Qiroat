# Овозсиз намуна: вақт жадвалини сценарийдаги матн узунлигидан тузади (ElevenLabs га сўров йўқ, кредит кетмайди).
# DARS=dars-01-sarf python3 ovozsiz.py → chiqish/vaqt.json. Матн субтитр бўлиб чиқади (sarf.js, KITOB.matn)
import re,json,os
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..',os.environ['DARS'],'');S=[];sec=0
for l in open(P+'ssenariy.txt'):
    l=l.strip()
    if re.match(r'^\d+\. ',l): sec+=1
    m=re.match(r'^([ДЖ]): (.*?)(?:\s+\[танаффус (\d+) с\])?$',l)
    if m: S.append((sec,'U' if m[1]=='Д' else 'A',m[2],float(m[3]) if m[3] else (.45 if m[1]=='Д' else .7)))
ev=[];t=0
for i,(s,k,x,p) in enumerate(S):
    if i+1==len(S): p=3
    elif S[i+1][0]!=s: p=max(p,1.3)
    n=len(re.sub('[\u064b-\u0652\u0670]','',x));d=max(1.2,n/13.5) if k=='U' else max(1.2,n/6.5)
    tot=round(max(d+p,1.9 if k=='A' else 0)*25)/25;ev.append(dict(s=s,k=k,t=x,st=round(t,3),d=round(d,3),e=round(t+tot,3),c=None));t+=tot
os.makedirs(P+'chiqish',exist_ok=True);json.dump(ev,open(P+'chiqish/vaqt.json','w'),ensure_ascii=False);print(len(ev),round(t,1))

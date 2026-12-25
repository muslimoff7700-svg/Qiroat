import re,json
src=open("build.py").read().split("im_w=")[0]
exec(src)   # P: (тур, матн) -> PCM
ev=[];pcm=bytearray();sec=0;n=0
for k,t,p in S:
    if k=='H': sec+=1;n=0;continue
    if sec==4 and n and k=='U': p=4.6
    if sec==2 and n and k=='U': p=2.6
    if sec==6 and k=='U' and n: p=3
    a=P[(k,t)]; d=len(a)/2/SR; tot=round((d+p)*FPS)/FPS
    ev.append(dict(s=sec,n=n,k=k,t=t,st=round(len(pcm)/2/SR,3),d=round(d,3),e=round(len(pcm)/2/SR+tot,3)))
    pcm.extend(a); pcm.extend(bytes(2*(round(tot*SR)-len(a)//2))); n+=1
open("a2.raw","wb").write(pcm); json.dump(ev,open("tl.json","w"),ensure_ascii=False)
print(len(ev),ev[-1]["e"])

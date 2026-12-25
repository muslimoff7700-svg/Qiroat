# Видеодаги қўл чизмаси: ўнг қўл, кафти досқага қараган, ручка учи (0,0) да. Ишлатиш: python3 qol.py → eng.js даги «$('hd').innerHTML» қаторини янгилайди
# Керак: pip install numpy shapely. Бармоқ = марказий чизиқ нуқталари + ҳар нуқтадаги ярим қалинлик.
import re,os,sys,numpy as np
from shapely.geometry import Polygon,LineString,Point
from shapely.ops import unary_union,linemerge
K,C,D,N='#3a2a20','#edc09a','#d39d74','#f9e0cb'
def spl(P,n=24):   # нуқталардан силлиқ ўтадиган чизиқ (Catmull–Rom)
    P=np.array(P,float);P=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]);o=[]
    for i in range(1,len(P)-2):
        a,b,c,d=P[i-1:i+3]
        for t in np.linspace(0,1,n,endpoint=False): o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.array(o+[P[-2]])
def bar(P): Q=spl(P);return unary_union([Point(a[:2]).buffer(a[2]).union(Point(b[:2]).buffer(b[2])).convex_hull for a,b in zip(Q,Q[1:])]).simplify(.15)
IDX=[(192,126,20),(163,90,18.5),(121,47,16.5),(87,32,14.5),(57,32,12.5)]
MID=[(216,118,20),(190,72,18.5),(151,28,16.5),(118,15,14.5),(94,21,12.5)]
RNG=[(240,120,19),(218,68,18),(184,24,16),(154,12,14),(130,20,12)]
PNK=[(262,140,18),(243,82,16.5),(212,40,14.5),(187,29,12.5),(168,37,11)]
THM=[(226,226,30),(180,196,26),(132,160,20),(88,112,18),(64,78,15),(55,64,13)]
ix,md,rn,pk,th=map(bar,(IDX,MID,RNG,PNK,THM))
kaft=Polygon(spl([(162,94),(188,72),(216,68),(243,82),(270,124),(285,152),(303,186),(240,250),(200,234),(166,200),(150,152),(162,94)],10)).buffer(0)
s1=lambda g,r:g.buffer(r).buffer(-r)
tana=s1(unary_union([kaft,th,ix]),9)   # кафт, бош ва кўрсаткич бармоқ: ораси силлиқ туташади
ham=s1(unary_union([tana,md,rn,pk]),4)
ich=kaft.buffer(-14)
def yo(c): c=list(c);return 'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in c)
def pg(g): return ''.join(yo(r.coords)+'Z' for p in (g.geoms if hasattr(g,'geoms') else [g]) for r in [p.exterior,*p.interiors])
def ln(g):
    if g.geom_type!='LineString': g=linemerge([x for x in g.geoms if x.geom_type=='LineString'])
    return ''.join(yo(x.simplify(.2).coords) for x in (g.geoms if hasattr(g,'geoms') else [g]) if x.length>6)
st=lambda d,w=5,c=K:f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
fl=lambda d,c=C:f'<path d="{d}" fill="{c}"/>'
def tir(P,l,w):   # тирноқ: бармоқ учида, ўқи бўйлаб
    (x,y,_),(a,b,_)=P[-1],P[-2];g=np.degrees(np.arctan2(b-y,a-x));return f'<g transform="translate({x} {y}) rotate({g:.0f})"><path d="M-9 0C-9 {-w} 2 {-w} {l} {-w*.8:.1f}Q{l+4} 0 {l} {w*.8:.1f}C2 {w} -9 {w} -9 0Z" fill="{N}" stroke="{D}" stroke-width="2.5"/></g>'
def bug(P,i,k=.42,z0=0):   # бўғим чизиғи: бармоққа кўндаланг икки параллел ёй
    x,y,r=P[i];q=np.array(P[i+1][:2])-np.array(P[i-1][:2]);u=q/np.linalg.norm(q);n=np.array([-u[1],u[0]]);x,y=np.array([x,y])+n*r*z0;o=''
    for s,z in((-3.5,k),(3.5,k*.75)): a,b=np.array([x,y])+u*s-n*r*z,np.array([x,y])+u*s+n*r*z;m=(a+b)/2+u*5;o+=f'M{a[0]:.1f} {a[1]:.1f}Q{m[0]:.1f} {m[1]:.1f} {b[0]:.1f} {b[1]:.1f}'
    return st(o,2.6,D)
B=lambda g:LineString(g.exterior.coords)
h='<path d="M234 264L314 184L470 372L372 462Z" fill="url(#sl)"/>'
h+=fl(pg(ham))+bug(MID,2,.4,.12)+bug(RNG,2,.32,.4)+bug(PNK,2,.24,.55)
yon=lambda g,orqa,old:B(g).intersection(orqa).difference(ich).difference(old) if old else B(g).intersection(orqa).difference(ich)
h+=st(ln(yon(rn,pk,md).difference(kaft.buffer(-4))),4)+st(ln(yon(md,rn.union(pk),ix)),4)+st(pg(ham))
h+=tir(THM,13,9)+bug(THM,3)
h+='<g transform="rotate(-50)"><path d="M0 0L-10 30H10Z" fill="#dfe6ee" stroke="#1a2c48" stroke-width="3" stroke-linejoin="round"/><rect x="-12" y="30" width="24" height="226" rx="9" fill="#123f78" stroke="#0a2448" stroke-width="3"/><rect x="-12" y="40" width="24" height="9" fill="#c79a2a"/><rect x="2" y="56" width="5" height="186" rx="2" fill="#4f7fbd"/></g>'
h+='<path d="M226 250L304 172L330 201L252 279Z" fill="#1a1f2b" stroke="#1a1f2b" stroke-width="8" stroke-linejoin="round"/>'
h+=fl(pg(ix.intersection(ham).difference(kaft.buffer(-3))))+st(ln(B(ix).difference(kaft.buffer(-9))))+tir(IDX,13,8)+bug(IDX,2)
SL='<defs><linearGradient id=sl gradientUnits=userSpaceOnUse x1=270 y1=220 x2=420 y2=415><stop offset=0 stop-color="#123f78"/><stop offset=.45 stop-color="#2d5a96"/><stop offset=1 stop-color="#2d5a96" stop-opacity=0 /></linearGradient></defs>'
if len(sys.argv)>1: open(sys.argv[1],'w').write(f'<body style="margin:0;background:#f0ede1"><svg width=1000 height=900 viewBox="-40 -60 500 450">{SL}{h}</svg>')   # намуна
else:
    p=os.path.join(os.path.dirname(os.path.abspath(__file__)),'eng.js');s=open(p).read();s,n=re.subn(r"\$\('hd'\)\.innerHTML=`.*?`;",lambda m:"$('hd').innerHTML=`"+SL+'<g id=hg>'+h+"</g>`;",s,flags=re.S);assert n==1;open(p,'w').write(s)

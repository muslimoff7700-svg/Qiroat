import json,os,subprocess,hashlib,sys
from concurrent.futures import ThreadPoolExecutor
T=[t.replace('  ',' ') for t in json.load(open('les1.json'))]
UZ=["Бу китоб.","Бу чизғич.","Доска қаерда?","Сиёҳдон қаерда?","Қаламни ол.","Дафтарни келтир.","Бу варақ.","Китобни ол.","Бу нима? Чизғич.","Сиёҳли ручкани келтир.","Перони ол.","Дафтар қаерда?","Варақ қаерда?","Бу сиёҳ."]
W=[("كِتَابٌ","Китоб."),("قَلَمٌ","Қалам."),("وَرَقٌ","Қоғоз, варақ."),("حِبْرٌ","Сиёҳ."),("مِسْطَرَةٌ","Чизғич."),("سَبُّورَةٌ","Синф доскаси."),("مِحْبَرَةٌ","Сиёҳдон."),("كُرَّاسَةٌ","Дафтар."),("رِيشَةٌ","Перо.")]
S=[]  # (тур, матн, танаффус)
H=lambda t:S.append(('H',t,0)); U=lambda t,p=.6:S.append(('U',t,p)); A=lambda t,p=.6:S.append(('A',t,p))
H("1. Кириш")
U("Ассалому алайкум! «Мабдаул қироат» китобининг биринчи дарсига хуш келибсиз. Бугун уч нарсани ўрганамиз: «бу» дейишни, «қаерда» деб сўрашни ва «ол», «келтир» деб айтишни.",1)
H("2. Янги сўзлар")
U("Аввал янги сўзлар. Арабчасини эшитинг ва танаффусда такрорланг.",1)
for a,u in W: A(a,.6); U(u,2.2)
H("3. Қоида")
U("Энди битта қоида. Араб тилида ҳар бир исм ё музаккар, яъни эркак жинсида, ё муаннас, яъни аёл жинсида бўлади. Музаккарга шундай дейилади:",.4)
A("هَذَا",.8); U("Муаннасга эса:",.4); A("هَذِهِ",.8)
U("Муаннаснинг энг кўп учрайдиган белгиси — сўз охиридаги думалоқ «та». Солиштиринг:",.5)
A(T[0],.9); A(T[1],1.2)
H("4. Дарс матни")
U("Энди дарс матни. Ҳар гапни эшитинг, таржимасини билиб олинг ва танаффусда арабчасини такрорланг.",1)
for a,u in zip(T,UZ): A(a,.7); U(u,2.8)
H("5. Ўзингизни синанг")
U("Энди ўзингизни синанг. Мен ўзбекчасини айтаман, сиз танаффусда арабчасини айтинг. Кейин тўғри жавобни эшитасиз.",1)
for i in (0,2,4,5,9): U(UZ[i],4); A(T[i],1.5)
H("6. Матнни қайта тинглаш")
U("Баракалла! Энди матнни бошидан охиригача, таржимасиз тингланг.",1)
for a in T: A(a,1)
U("Биринчи дарс тугади. Иккинчи дарсда кўришгунча, саломат бўлинг!",.5)
G,Dn="JBFqnCBsd6RMkjVDRZzb","onwK4e9ZLuTAKqWW03F9"
def kk(t): return t.replace('ҳ','һ').replace('Ҳ','Һ').replace('ў','ө').replace('Ў','Ө').replace('«','').replace('»','')
def req(text,voice,lang,f):
    if os.path.exists(f): return 0
    b={"text":text,"model_id":"eleven_v3","seed":7,"voice_settings":{"stability":0.5}}
    if lang: b["language_code"]=lang
    for _ in range(3):
        r=subprocess.run(["curl","-sS","-m","60","-o",f+".tmp","-w","%{http_code}","-H","Content-Type: application/json","--data-binary",json.dumps(b,ensure_ascii=False),f"https://api.elevenlabs.io/v1/text-to-speech/{voice}?output_format=mp3_44100_64"],capture_output=True,text=True)
        if r.stdout=="200": os.rename(f+".tmp",f); return len(text)
        if r.stdout!="429": break
        import time; time.sleep(3)
    print("ХАТО",r.stdout,text,open(f+".tmp",errors="replace").read()[:300]); return 0
def fn(k,t):
    if k=='A' and t in T: return None
    return f"seg/{k}{hashlib.md5(t.encode()).hexdigest()[:10]}.mp3"
def path(k,t):
    return fn(k,t) or f"B/{[x for x in T].index(t):02d}.mp3"
def dur(f): return float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f],capture_output=True,text=True).stdout)
if __name__=="__main__":
    J={(k,t) for k,t,_ in S if k!='H' and fn(k,t)}
    print("бўлак:",len(J),"белги:",sum(len(t) for _,t in J))
    if sys.argv[1:]==["dry"]: sys.exit()
    with ThreadPoolExecutor(2) as ex: n=sum(ex.map(lambda j:req(kk(j[1]) if j[0]=='U' else j[1],Dn if j[0]=='U' else G,'kk' if j[0]=='U' else 'ar',fn(*j)),J))
    print("сарфланди:",n)
    for k,t in sorted(J): 
        d=dur(fn(k,t)); r=len(t)/d
        if r<4 or r>22: print("шубҳали",k,t,round(d,2))

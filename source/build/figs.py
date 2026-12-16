"""Generate course SVG figures. Light panel background so they read in dark mode and Obsidian too."""
import math, os
OUT = os.path.join(os.path.dirname(__file__), '..', 'src', 'figs')
os.makedirs(OUT, exist_ok=True)
INK='#1f2933'; MUTED='#5b6670'; BLUE='#2563a8'; TEAL='#0f7b6c'; AMBER='#b26a00'; RED='#b42318'; GRID='#d7dde3'; FILL='#eef3f8'
FONT="font-family='-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif'"
def svg(w,h,body,title):
    return (f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 {w} {h}' role='img' aria-label='{title}' {FONT}>"
            f"<title>{title}</title><rect width='{w}' height='{h}' rx='10' fill='#ffffff' stroke='{GRID}'/>"
            "<defs><marker id='a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'>"
            f"<path d='M0,0 L10,5 L0,10 z' fill='{INK}'/></marker></defs>{body}</svg>")
def t(x,y,s,size=13,fill=INK,anchor='middle',weight='400'):
    return f"<text x='{x}' y='{y}' font-size='{size}' fill='{fill}' text-anchor='{anchor}' font-weight='{weight}'>{s}</text>"
def line(x1,y1,x2,y2,c=INK,w=1.5,dash=None,arrow=False,both=False):
    d=f" stroke-dasharray='{dash}'" if dash else ''
    m=" marker-end='url(#a)'" if arrow else ''
    if both: m+=" marker-start='url(#a)'"
    return f"<line x1='{x1}' y1='{y1}' x2='{x2}' y2='{y2}' stroke='{c}' stroke-width='{w}'{d}{m}/>"
def drone(cx,cy,s=1.0,c=INK):
    a=22*s; r=9*s
    b=f"<rect x='{cx-10*s}' y='{cy-6*s}' width='{20*s}' height='{12*s}' rx='3' fill='{c}'/>"
    for dx,dy in [(-a,-a*0.5),(a,-a*0.5),(-a,a*0.5),(a,a*0.5)]:
        b+=line(cx,cy,cx+dx,cy+dy,c,2*s)+f"<ellipse cx='{cx+dx}' cy='{cy+dy}' rx='{r*1.4}' ry='{r*0.45}' fill='none' stroke='{c}' stroke-width='1.5'/>"
    return b
def person(x,y,c=INK):
    return (f"<circle cx='{x}' cy='{y-26}' r='6' fill='{c}'/>"+line(x,y-20,x,y-6,c,2.5)+line(x,y-6,x-6,y+6,c,2)+line(x,y-6,x+6,y+6,c,2)
            +line(x,y-16,x+9,y-22,c,2)+line(x+9,y-22,x+9,y-34,c,1.5))
def tower(x,y,c=INK):
    return f"<path d='M{x-14},{y} L{x},{y-50} L{x+14},{y} M{x-9},{y-18} L{x+9},{y-18}' fill='none' stroke='{c}' stroke-width='2'/>"+line(x,y-50,x,y-62,c,2)
F={}
# 1 links
b=drone(320,80,1.2)
items=[(85,235,'C2 control','900 MHz / 2.4 GHz','to ground station',BLUE,1),
       (240,290,'Telemetry','900 MHz / 2.4 GHz','to laptop GCS',TEAL,1),
       (400,290,'Video downlink','5.8 GHz / 2.4 GHz','to goggles',AMBER,0),
       (555,235,'Remote ID','Bluetooth / Wi-Fi','to phones, FAA',MUTED,0)]
for x,y,l1,l2,l3,c,both in items:
    b+=line(320,100,x,y-32,c,2.5,arrow=True,both=bool(both))
    b+=f"<rect x='{x-70}' y='{y-30}' width='140' height='52' rx='6' fill='{FILL}' stroke='{c}'/>"+t(x,y-13,l1,12,c,'middle','700')+t(x,y+1,l2,11,INK)+t(x,y+15,l3,11,MUTED)
b+=f"<rect x='530' y='20' width='80' height='22' rx='4' fill='{FILL}' stroke='{INK}'/>"+t(570,35,'GNSS sats',11)+t(570,58,'1575 MHz, receive only',11,MUTED)
b+=line(530,38,350,72,INK,1.5,'5 4',True)
b+=f"<rect x='30' y='20' width='110' height='22' rx='4' fill='{FILL}' stroke='{RED}'/>"+t(85,35,'Payload radio',11)+t(85,58,'repeater, mesh, LTE',11,RED)
b+=line(140,38,292,74,RED,2,'5 4',True,True)
F['links']=svg(640,320,b,'The radio links on a typical drone')
# 2 bands (log axis 100 MHz - 10 GHz)
x0,x1=50,600
def fx(f): return x0+(math.log10(f)-2)/(2)*(x1-x0)
b=line(x0,200,x1,200,INK,1.5)
for f in [100,200,500,1000,2000,5000,10000]:
    b+=line(fx(f),196,fx(f),204)+t(fx(f),220,(f"{f} MHz" if f<1000 else f"{f//1000} GHz"),11,MUTED)
bands=[(144,148,'2 m ham',BLUE,0),(150,174,'VHF public safety',MUTED,1),(420,450,'70 cm ham',BLUE,0),(902,928,'900 ISM',TEAL,1),
       (1240,1300,'23 cm / 1.2 GHz video',AMBER,2),(1559,1610,'GNSS L1',RED,0),(2400,2483,'2.4 GHz ISM',TEAL,1),
       (5030,5091,'Part 88 UAS',RED,2),(5725,5850,'5.8 GHz',TEAL,0)]
for lo,hi,n,c,row in bands:
    xa,xb=fx(lo),fx(hi); w=max(4,xb-xa); y=170-row*42
    b+=f"<rect x='{xa}' y='{y}' width='{w}' height='26' fill='{c}' opacity='0.85'/>"
    b+=line(xa+w/2,y+26,xa+w/2,196,c,1,'2 3')+t(xa+w/2,y-5,n,11,c,'middle','600')
b+=t(320,250,'Frequency (log scale). Higher: shorter wavelength, smaller antennas, more path loss, less bending around things.',11,MUTED)
F['bands']=svg(640,265,b,'Bands used on drones, on a log frequency axis')
# 3 db ladder
b=''
rows=[(40,'10 W'),(37,'5 W'),(33,'2 W'),(30,'1 W'),(27,'500 mW'),(24,'250 mW'),(20,'100 mW'),(14,'25 mW'),(10,'10 mW'),(0,'1 mW'),(-30,'1 µW'),(-90,'1 pW, a strong received signal'),(-110,'near a LoRa receiver limit')]
for i,(d,w) in enumerate(rows):
    y=34+i*20
    b+=f"<rect x='84' y='{y-13}' width='{max(6,(d+120)*2.0)}' height='15' fill='{BLUE if d>=0 else TEAL}' opacity='0.8'/>"
    b+=t(76,y,f"{d:+d} dBm".replace('+0','0'),12,INK,'end','600')+t(92+max(6,(d+120)*2.0),y,w,12,INK,'start')
b+=t(330,310,'+3 dB doubles power, +10 dB is ×10. Every row is a power you will meet.',12,MUTED)
F['db']=svg(640,322,b,'dBm ladder from 10 W down to receiver limits')
# 4 horizon
b=f"<path d='M20,240 Q320,150 620,240' fill='{FILL}' stroke='{INK}' stroke-width='1.5'/>"
b+=drone(120,70,0.9)+line(120,90,120,212,MUTED,1,'4 3')+t(110,150,'h1 = 120 m',12,INK,'end')
b+=person(520,214)+line(120,80,520,180,BLUE,2.5,arrow=True)
b+=t(600,48,'d ≈ 4.12 (√h1 + √h2) km',14,BLUE,'end','700')+t(600,66,'120 m drone to 2 m handheld: about 51 km',12,INK,'end')
b+=t(320,268,'Earth bulges between them. Height wins: horizon grows with the square root of height.',12,MUTED)
F['horizon']=svg(640,285,b,'Radio horizon from a drone to a handheld')
# 5 fresnel
b=tower(60,220)+drone(580,70,0.9)
b+=line(60,158,580,80,BLUE,2)
cx,cy=320,119; ang=math.degrees(math.atan2(80-158,520))
b+=f"<ellipse cx='{cx}' cy='{cy}' rx='265' ry='46' transform='rotate({ang} {cx} {cy})' fill='{BLUE}' fill-opacity='0.1' stroke='{BLUE}' stroke-dasharray='5 4'/>"
b+=f"<ellipse cx='{cx}' cy='{cy}' rx='255' ry='28' transform='rotate({ang} {cx} {cy})' fill='none' stroke='{TEAL}' stroke-dasharray='2 3'/>"
b+=f"<path d='M250,240 L300,150 L350,240 Z' fill='#c9d3c0' stroke='{INK}'/>"+t(300,232,'hill',12)
b+=t(430,190,'First Fresnel zone',12,BLUE,'start','600')+t(430,206,'inner 60 percent must stay clear',12,TEAL,'start')
b+=t(320,262,'r (m) = 8.66 √(D km / f GHz) at the midpoint. 5 km at 2.4 GHz: 12.5 m.',12,MUTED)
F['fresnel']=svg(640,280,b,'Fresnel zone with a hill intruding')
# 6 dipole
b=line(120,120,300,120,INK,5)+line(340,120,520,120,INK,5)+f"<circle cx='320' cy='120' r='6' fill='{RED}'/>"+line(320,126,320,190,RED,2)+t(320,205,'feed line (coax, 50 Ω)',12,RED)
b+=f"<path d='M120,120 Q220,40 300,70' fill='none' stroke='{BLUE}' stroke-width='2'/><path d='M340,70 Q420,40 520,120' fill='none' stroke='{BLUE}' stroke-width='2'/>"
b+=t(320,52,'current: maximum at the feed, zero at the tips',12,BLUE)
b+=line(120,150,520,150,MUTED,1,arrow=True,both=True)+t(420,168,'λ/2 ≈ 143 / f(MHz) m',12,INK,'middle','600')
b+=t(320,240,'146 MHz: about 98 cm tip to tip. 915 MHz: 16 cm. 2.4 GHz: 6 cm (shortened about 5 percent in practice).',12,MUTED)
F['dipole']=svg(640,258,b,'Half-wave dipole with current distribution')
# 7 polar patterns
def polar(cx,cy,R,fn,c,label):
    pts=[]
    for i in range(0,361,3):
        a=math.radians(i); r=R*fn(a); pts.append(f"{cx+r*math.cos(a):.1f},{cy-r*math.sin(a):.1f}")
    s=''.join(f"<circle cx='{cx}' cy='{cy}' r='{R*k}' fill='none' stroke='{GRID}'/>" for k in (0.25,0.5,0.75,1))
    s+=line(cx-R,cy,cx+R,cy,GRID,1)+line(cx,cy-R,cx,cy+R,GRID,1)
    return s+f"<polygon points='{' '.join(pts)}' fill='{c}' fill-opacity='0.2' stroke='{c}' stroke-width='2'/>"+t(cx,cy+R+22,label,12,INK,'middle','600')
b=polar(170,130,95,lambda a:abs(math.cos(a)),BLUE,'Vertical dipole, side view')
b+=t(170,28,'null straight up and down',11,RED)
def yagi(a):
    v=abs(math.cos(a/2))**8
    return max(v,0.12*abs(math.sin(3*a))) 
b+=polar(470,130,95,yagi,TEAL,'Directional (Yagi / patch), top view')
b+=t(470,28,'gain toward one direction, less elsewhere',11,TEAL)
F['polar']=svg(640,265,b,'Antenna radiation patterns')
# 8 budget waterfall
steps=[('Ptx',20,'abs'),('Cable',-1,'d'),('Tx ant',2,'d'),('Path loss 2 km',-106,'d'),('Rx ant',2,'d'),('Cable',-1,'d')]
lvl=0; x=60; b=''
def Y(d): return 40+(30-d)*1.5
b+=line(50,Y(0),610,Y(0),GRID)+t(46,Y(0)+4,'0 dBm',10,MUTED,'end')
for n,v,k in steps:
    if k=='abs': a,c=0,v
    else: a,c=lvl,lvl+v
    top,bot=Y(max(a,c)),Y(min(a,c)); col=BLUE if v>=0 else AMBER
    b+=f"<rect x='{x}' y='{top}' width='62' height='{max(2,bot-top)}' fill='{col}' opacity='0.85'/>"+t(x+31,Y(min(a,c))+16 if v<0 else top-6,f"{v:+d}",12,INK,'middle','600')
    b+=t(x+31,262,n,11,MUTED); lvl=c; x+=80
b+=f"<rect x='{x}' y='{Y(lvl)}' width='62' height='4' fill='{INK}'/>"+t(x+31,Y(lvl)-8,f"{lvl} dBm",12,INK,'middle','700')+t(x+31,262,'Received',11,MUTED)
b+=line(50,Y(-105),610,Y(-105),RED,2,'6 4')+t(605,Y(-105)-6,'sensitivity −105 dBm',11,RED,'end','600')
b+=t(330,290,f'Margin = {lvl} − (−105) = {lvl+105} dB. Plan 10 dB or more in clear line of sight, 20 dB with clutter.',12,INK)
F['budget']=svg(640,305,b,'Link budget waterfall for a 2.4 GHz control link')
# 9 qam
b=''
import random; random.seed(4)
for panel,(cx,noise,lab) in enumerate([(170,5,'High SNR: dots stay in their boxes'),(470,15,'Low SNR: clouds overlap, bit errors')]):
    b+=f"<rect x='{cx-110}' y='30' width='220' height='220' fill='none' stroke='{GRID}'/>"+line(cx-110,140,cx+110,140,GRID)+line(cx,30,cx,250,GRID)
    for i in (-3,-1,1,3):
        for q in (-3,-1,1,3):
            px,py=cx+i*25,140-q*25
            for _ in range(14): b+=f"<circle cx='{px+random.gauss(0,noise):.1f}' cy='{py+random.gauss(0,noise):.1f}' r='1.8' fill='{BLUE if panel==0 else AMBER}' opacity='0.6'/>"
            b+=f"<circle cx='{px}' cy='{py}' r='3' fill='{INK}'/>"
    b+=t(cx,272,lab,12,INK,'middle','600')
b+=t(320,20,'16-QAM: 4 bits per symbol. More points need more SNR.',12,MUTED)
F['qam']=svg(640,290,b,'16-QAM constellation at high and low SNR')
# 10 relay
b=f"<path d='M20,250 L230,250 L320,120 L410,250 L620,250' fill='#c9d3c0' stroke='{INK}'/>"+t(320,242,'ridge blocks the direct path',11)
b+=tower(70,250)+person(570,248)+line(85,190,555,212,RED,1.5,'4 4')+t(470,186,'×',22,RED)
b+=drone(320,60,1.1)+line(80,186,296,72,BLUE,2.5,arrow=True,both=True)+line(344,72,560,210,BLUE,2.5,arrow=True,both=True)
b+=t(170,110,'hop 1: clear LOS',12,BLUE,'end','600')+t(470,118,'hop 2: clear LOS',12,BLUE,'start','600')
b+=t(320,278,'A relay at altitude turns one blocked path into two clear ones. Each hop gets its own link budget.',12,MUTED)
F['relay']=svg(640,292,b,'Airborne relay over a ridge')
# 11 repeater drone
b=drone(320,60,1.1)+line(320,72,320,104,INK,2)
b+=f"<path d='M320,104 L120,250 L520,250 Z' fill='{BLUE}' fill-opacity='0.08' stroke='{BLUE}' stroke-dasharray='5 4'/>"
b+=f"<path d='M320,104 L292,250 L348,250 Z' fill='{RED}' fill-opacity='0.15' stroke='{RED}' stroke-dasharray='3 3'/>"+t(320,268,'cone of silence (antenna null)',11,RED,'middle','600')
for x in (170,240,410,470): b+=person(x,246,TEAL)
b+=t(24,112,'input f1',12,TEAL,'start','700')+t(24,128,'e.g. 146.xx MHz',11,TEAL,'start')+t(616,112,'output f2',12,BLUE,'end','700')+t(616,128,'offset or other band',11,BLUE,'end')
b+=line(175,205,302,98,TEAL,1.5,arrow=True)+line(338,98,465,205,BLUE,1.5,arrow=True)
b+=t(320,288,'Isolation between f1 and f2 on one airframe is the hard part: duplexer, cross-band, or split-site.',12,MUTED)
F['repeater']=svg(640,300,b,'Repeater drone coverage and cone of silence')
# 12 mesh
nodes={'G':(70,220),'A':(200,110),'B':(330,200),'C':(460,90),'D':(580,190)}
links=[('G','A'),('G','B'),('A','B'),('A','C'),('B','C'),('C','D'),('B','D')]
b=''
for u,v in links:
    (x1,y1),(x2,y2)=nodes[u],nodes[v]; b+=line(x1,y1,x2,y2,BLUE,2)
for n,(x,y) in nodes.items():
    if n=='G': b+=f"<rect x='{x-26}' y='{y-16}' width='52' height='32' rx='6' fill='{FILL}' stroke='{INK}'/>"+t(x,y+5,'Ground',11,INK,'middle','600')
    else: b+=f"<circle cx='{x}' cy='{y}' r='24' fill='{FILL}' stroke='{INK}'/>"+drone(x,y,0.6)+t(x,y-30,f"Drone {n}",11,INK,'middle','600')
b+=t(330,268,'Every node routes for the others. Ground to D: 2 hops via B, or 3 via A and C.',12,INK)
b+=t(330,286,'Each extra hop on one shared channel roughly divides throughput and adds latency.',12,MUTED)
F['mesh']=svg(640,300,b,'Drone mesh network with multiple routes')
for k,v in F.items():
    open(os.path.join(OUT,k+'.svg'),'w').write(v)
print(len(F),'figures')

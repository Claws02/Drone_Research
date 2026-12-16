"""Second set of course figures (depth round). Uses the helpers in figs.py."""
import math, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from figs import svg, t, line, drone, person, tower, OUT, INK, MUTED, BLUE, TEAL, AMBER, RED, GRID, FILL
G={}
def box(x,y,w,h,c=INK,fill=FILL,r=6): return f"<rect x='{x}' y='{y}' width='{w}' height='{h}' rx='{r}' fill='{fill}' stroke='{c}' stroke-width='1.5'/>"
def lbl(x,y,w,h,a,b='',c=INK,fill=FILL):
    s=box(x,y,w,h,c,fill)+t(x+w/2,y+h/2+(-3 if b else 5),a,12,c,'middle','700')
    if b: s+=t(x+w/2,y+h/2+13,b,11,MUTED)
    return s
def path(d,c=INK,w=2,fill='none',dash=None):
    return f"<path d='{d}' stroke='{c}' stroke-width='{w}' fill='{fill}'"+(f" stroke-dasharray='{dash}'" if dash else '')+"/>"
def poly(pts,c=INK,w=2,fill='none',dash=None):
    return f"<polyline points='{' '.join(f'{x:.1f},{y:.1f}' for x,y in pts)}' stroke='{c}' stroke-width='{w}' fill='{fill}'"+(f" stroke-dasharray='{dash}'" if dash else '')+"/>"

# --- m01 failsafe timeline
b=t(320,28,'Lost C2 link: what a typical failsafe does over time',14,INK,'middle','700')
b+=line(40,150,600,150,INK,2,arrow=True)+t(600,172,'time',11,MUTED,'end')
steps=[(70,'0 s','Last packet',BLUE),(190,'≈0.3 to 1 s','Receiver declares',MUTED),(320,'1 to 2 s','FC timeout:',AMBER),(445,'+ seconds','Climb to RTL height',AMBER),(560,'+ minutes','Fly home, land',TEAL)]
for x,ts,a,c in steps:
    b+=f"<circle cx='{x}' cy='150' r='6' fill='{c}'/>"+t(x,132,ts,11,MUTED)
    b+=t(x,196,a,12,c,'middle','700')
b+=t(320,212,'hold, land or return',11,MUTED)+t(190,212,'"failsafe" (no pulses',11,MUTED)+t(190,226,'or set values)',11,MUTED)
b+=lbl(40,56,170,48,'If the link returns','pilot regains control',TEAL)+lbl(235,56,170,48,'Telemetry lost','ground blind, drone flies on',MUTED)+lbl(430,56,170,48,'Video lost','FPV: emergency now',RED)
b+=t(320,252,'Typical values. Your timeouts and actions are parameters: check them in PX4, ArduPilot or Betaflight before you fly.',11,MUTED)
G['failsafe']=svg(640,265,b,'Lost-link failsafe timeline')

# --- m02 wave and wavelength
b=t(320,26,'One wavelength: the distance the wave travels in one cycle',14,INK,'middle','700')
pE=[(40+i*2,110-45*math.sin(i*2*math.pi/140)) for i in range(281)]
b+=line(40,110,610,110,GRID,1)+poly(pE,BLUE,2.5)
pH=[(40+i*2,110+18*math.sin(i*2*math.pi/140)) for i in range(281)]
b+=poly(pH,AMBER,1.8,dash='5 3')
b+=line(110,52,390,52,INK,1.5,arrow=True,both=True)+t(250,46,'λ = 300 / f(MHz) metres',12,INK,'middle','700')
b+=t(600,70,'E field',12,BLUE,'end','700')+t(600,178,'H field (at right angles)',12,AMBER,'end','700')
rows=[('146 MHz','2.05 m','51 cm'),('433 MHz','69 cm','17 cm'),('915 MHz','33 cm','8.2 cm'),('2.44 GHz','12.3 cm','3.1 cm'),('5.8 GHz','5.2 cm','1.3 cm')]
y=200; b+=t(40,y,'Band',12,MUTED,'start','700')+t(150,y,'λ',12,MUTED,'start','700')+t(240,y,'λ/4 whip',12,MUTED,'start','700')+t(360,y,'λ/4 drawn to scale (1 px = 2 mm)',12,MUTED,'start','700')
for i,(f,l,q) in enumerate(rows):
    yy=y+20+i*19; mm=float(q.split()[0])*(10 if 'cm' in q else 1000)
    b+=t(40,yy,f,12,INK,'start')+t(150,yy,l,12,INK,'start')+t(240,yy,q,12,INK,'start')+f"<rect x='360' y='{yy-9}' width='{min(260,mm/2):.1f}' height='8' fill='{TEAL}'/>"
G['wave']=svg(640,305,b,'Wavelength and quarter-wave antenna size by band')

# --- m03 dB chain
blocks=[('Radio out','+20 dBm',20,BLUE),('Cable','−1 dB',-1,MUTED),('Antenna','+3 dBi',3,TEAL),('Path','−100 dB',-100,RED),('Antenna','+2 dBi',2,TEAL),('Cable','−0.5 dB',-0.5,MUTED),('Receiver','sees',0,BLUE)]
b=t(320,24,'A link is a chain of adds and subtracts in dB',14,INK,'middle','700')
lev=0; x=20; pts=[]
Yl=lambda d:52+(25-d)*1.05
for i,(n,v,d,c) in enumerate(blocks):
    lev = d if i==0 else lev+d
    b+=lbl(x,190,80,40,n,v,c)
    pts+= [(x,Yl(lev)),(x+80,Yl(lev))]
    b+=t(x+40,Yl(lev)-6,f"{lev:+.1f}".replace('+','+').replace('-','−')+' dBm',11,c,'middle','700')
    x+=88
b+=poly(pts,INK,2)
for d in [20,0,-40,-80]:
    b+=line(14,Yl(d),626,Yl(d),GRID,1,'2 4')
b+=t(320,250,'Signal level after each block. Sum: 20 − 1 + 3 − 100 + 2 − 0.5 = −76.5 dBm at the receiver.',11,MUTED)
G['dbchain']=svg(640,262,b,'Link chain as dB additions')

# --- m04 multipath
b=t(320,24,'Multipath: copies of the signal arrive by different routes',14,INK,'middle','700')
b+=line(20,210,620,210,'#7a9a72',3)+drone(80,60,0.9)+person(560,205)
b+=f"<rect x='300' y='96' width='70' height='114' fill='{FILL}' stroke='{MUTED}'/>"+t(335,154,'building',11,MUTED)
b+=line(92,66,548,178,BLUE,2.5,arrow=True)+t(330,128,'',11)
b+=poly([(88,72),(300,210),(548,182)],AMBER,2,dash='6 4')+t(220,200,'ground bounce',11,AMBER,'middle','700')
b+=poly([(96,58),(370,110),(554,172)],TEAL,2,dash='3 3')+t(470,112,'reflection',11,TEAL,'middle','700')
b+=t(250,128,'direct path',11,BLUE,'middle','700')
b+=t(320,236,'At the receiver the copies add (stronger) or cancel (a fade). Move a few centimetres and the sum changes.',11,MUTED)
# fading trace
import random
rnd=random.Random(4); pts=[]; acc=0
vals=[]
for i in range(300):
    re=sum(math.cos(i*0.07*k+rnd.random()*0) for k in [])  # placeholder
for i in range(300):
    x=i/299
    re=sum(math.cos(2*math.pi*(x*fr)+ph) for fr,ph in [(3.1,0.4),(5.7,1.9),(8.3,2.6),(11.9,0.8),(2.2,4.1)])
    im=sum(math.sin(2*math.pi*(x*fr)+ph) for fr,ph in [(3.1,0.4),(5.7,1.9),(8.3,2.6),(11.9,0.8),(2.2,4.1)])
    vals.append(10*math.log10((re*re+im*im)/5+1e-4))
for i,v in enumerate(vals): pts.append((40+i*1.9,300+(-v)*2.6))
b+=t(40,268,'Received level as the drone moves (illustrative)',12,INK,'start','700')+line(40,300,610,300,GRID,1,'3 3')+t(610,295,'average',10,MUTED,'end')+poly(pts,BLUE,1.5)
b+=t(320,358,'Deep, narrow fades of 20 to 30 dB: this is why links carry fade margin and use two antennas.',11,MUTED)
G['multipath']=svg(640,370,b,'Multipath paths and the fading they cause')

# --- m05 antenna placement
b=t(320,24,'Where antennas go on the airframe',14,INK,'middle','700')
b+=t(170,50,'Side view',12,MUTED,'middle','700')
b+=f"<rect x='110' y='120' width='120' height='24' rx='5' fill='{INK}'/>"+t(170,136,'body',11,'#ffffff')
b+=f"<rect x='125' y='144' width='90' height='16' fill='{MUTED}'/>"+t(170,156,'battery',10,'#ffffff')
b+=line(60,118,280,118,INK,3)+f"<ellipse cx='60' cy='112' rx='28' ry='5' fill='none' stroke='{INK}'/><ellipse cx='280' cy='112' rx='28' ry='5' fill='none' stroke='{INK}'/>"
b+=line(160,160,145,200,TEAL,3)+line(180,160,195,200,TEAL,3)+t(170,216,'C2 dipoles hang below, at 90° (V)',11,TEAL,'middle','700')
b+=line(230,128,262,178,AMBER,3)+t(268,190,'video',11,AMBER,'start','700')
b+=path('M110,165 L40,230 L300,230 L230,165 Z',RED,1,f"{RED}",)
b=b.replace(f"fill='{RED}'/>",f"fill='{RED}' fill-opacity='0.08'/>",1)
b+=t(170,246,'clear view of the ground, away from',11,MUTED)+t(170,260,'carbon, battery and motor wiring',11,MUTED)
b+=t(470,50,'Top view',12,MUTED,'middle','700')
b+=f"<rect x='445' y='120' width='50' height='40' rx='5' fill='{INK}'/>"
for dx,dy in [(-1,-1),(1,-1),(-1,1),(1,1)]:
    b+=line(470,140,470+dx*70,140+dy*55,INK,3)+f"<circle cx='{470+dx*70}' cy='{140+dy*55}' r='18' fill='none' stroke='{INK}'/>"
b+=line(470,140,470,72,TEAL,3)+line(470,140,540,140,TEAL,3)+t(470,66,'ant A',11,TEAL,'middle','700')+t(546,144,'ant B',11,TEAL,'start','700')
b+=t(470,232,'Two antennas at 90° to each other: when',11,MUTED)+t(470,246,'the frame blocks one, the other sees through',11,MUTED)
G['placement']=svg(640,272,b,'Antenna placement on a multirotor')

# --- m06 receiver chain with Friis cascade
b=t(320,24,'Inside a receiver: the first stages set the noise figure',14,INK,'middle','700')
st=[('Antenna','',INK),('Filter','−1 dB',MUTED),('LNA','+20 dB, NF 1',TEAL),('Mixer','LO in',BLUE),('IF filter','sets B',BLUE),('ADC','',BLUE),('DSP','demod, FEC',BLUE)]
x=14
for i,(n,s,c) in enumerate(st):
    b+=lbl(x,60,78,46,n,s,c)
    if i: b+=line(x-12,83,x-1,83,INK,1.5,arrow=True)
    x+=90
b+=line(358,140,358,108,BLUE,1.5,arrow=True)+t(358,154,'local oscillator',11,BLUE)
b+=t(40,190,'Friis: F_total = F1 + (F2 − 1)/G1 + (F3 − 1)/(G1·G2) + …',13,INK,'start','700')
rows=[('LNA first','filter 1 dB, LNA 1 dB / 20 dB, mixer 10 dB','≈ 2.3 dB'),('No LNA','filter 1 dB, mixer 10 dB','≈ 11 dB'),('Long cable before LNA','3 dB cable, then the LNA chain','≈ 5.3 dB')]
for i,(a,c2,r) in enumerate(rows):
    y=216+i*22; b+=t(40,y,a,12,TEAL if i==0 else (RED if i==1 else AMBER),'start','700')+t(210,y,c2,12,MUTED,'start')+t(600,y,r,12,INK,'end','700')
b+=t(320,288,'Every dB of loss in front of the first amplifier adds about 1 dB to the noise figure.',11,MUTED)
G['rxchain']=svg(640,300,b,'Superheterodyne receiver chain and noise figure cascade')

# --- m06 spectrum view with interference
b=t(320,24,'What a spectrum analyzer shows at the launch site',14,INK,'middle','700')
X0,X1=50,610; Yd=lambda d:60+(-30-d)*2.2
for d in [-40,-60,-80,-100]:
    b+=line(X0,Yd(d),X1,Yd(d),GRID,1)+t(X0-4,Yd(d)+4,str(d),11,MUTED,'end')
rnd=random.Random(7); pts=[]
for i in range(281):
    x=X0+i*2; f=i/280
    lvl=-104+rnd.uniform(-2,2)
    lvl=max(lvl,-55-((f-0.3)/0.012)**2*3) if abs(f-0.3)<0.04 else lvl
    if 0.55<f<0.72: lvl=max(lvl,-92+rnd.uniform(-1.5,1.5))
    lvl=max(lvl,-62-((f-0.86)/0.004)**2*6) if abs(f-0.86)<0.02 else lvl
    pts.append((x,Yd(lvl)))
b+=poly(pts,BLUE,1.5)
b+=t(X0+0.3*560,Yd(-52),'your C2 signal',11,TEAL,'middle','700')+t(X0+0.635*560,Yd(-86),'Wi-Fi raising the floor 12 dB',11,AMBER,'middle','700')+t(X0+0.86*560,Yd(-58),'narrow carrier',11,RED,'middle','700')
b+=line(X0,Yd(-104),X1,Yd(-104),INK,1,'5 4')+t(X1,Yd(-104)+16,'thermal + receiver noise floor',11,MUTED,'end')
b+=t(320,262,'Survey before you fly: the floor you see is the floor your link has to beat.',11,MUTED)
G['spectrum']=svg(640,274,b,'Spectrum view with signal and interference')

# --- m08 spread spectrum
b=t(320,24,'Three ways to use a band (time across, frequency up)',14,INK,'middle','700')
def panel(x0,title):
    return box(x0,40,190,170,GRID,'#ffffff')+t(x0+95,232,title,12,INK,'middle','700')
b+=panel(20,'Narrowband: one channel')+f"<rect x='22' y='110' width='186' height='14' fill='{BLUE}'/>"
b+=panel(225,'FHSS: hop every few ms')
rnd=random.Random(3)
for i in range(12):
    b+=f"<rect x='{227+i*15.5:.1f}' y='{45+rnd.randint(0,10)*15}' width='14' height='12' fill='{TEAL}'/>"
b+=panel(430,'OFDM: many slow subcarriers')
for i in range(18):
    b+=f"<rect x='432' y='{48+i*9}' width='186' height='6' fill='{AMBER}' opacity='{0.55+0.45*(i%2)}'/>"
b+=t(320,256,'A narrow interferer hits one hop or a few subcarriers; error correction fixes the rest.',11,MUTED)
G['spread']=svg(640,268,b,'Narrowband, frequency hopping and OFDM in time and frequency')

# --- m08 duplex
b=t(320,24,'Sharing time (TDD) or frequency (FDD)',14,INK,'middle','700')
b+=t(160,52,'TDD: one channel, take turns',12,INK,'middle','700')
for i in range(8):
    c=BLUE if i%2==0 else AMBER
    b+=f"<rect x='{30+i*33}' y='70' width='30' height='36' fill='{c}'/>"+t(45+i*33,92,'up' if i%2==0 else 'dn',10,'#ffffff')
b+=t(160,126,'guard time between turns; ratio can change',11,MUTED)
b+=t(480,52,'FDD: two channels at once',12,INK,'middle','700')
b+=f"<rect x='350' y='64' width='262' height='18' fill='{BLUE}'/>"+t(481,77,'uplink f1',10,'#ffffff')
b+=f"<rect x='350' y='96' width='262' height='18' fill='{AMBER}'/>"+t(481,109,'downlink f2',10,'#ffffff')
b+=t(480,132,'needs a duplexer or separate antennas',11,MUTED)
b+=t(320,164,'Drone C2, Wi-Fi and most video links are TDD. Voice repeaters and cellular FDD bands are FDD.',11,MUTED)
G['duplex']=svg(640,178,b,'Time and frequency division duplex')

# --- m09 range vs rate
b=t(320,24,'Range against data rate: you cannot have both cheaply',14,INK,'middle','700')
X0,X1,Y0,Y1=70,610,220,46
xr=lambda r:X0+(math.log10(r)-(-3))/(math.log10(1000)+3)*(X1-X0)   # Mb/s 0.001..1000
yr=lambda k:Y0-(math.log10(k)-(-0.5))/(2.5)*(Y0-Y1)  # km 0.3..100
for r,lab in [(0.001,'1 kb/s'),(0.01,'10k'),(0.1,'100k'),(1,'1 Mb/s'),(10,'10M'),(100,'100M'),(1000,'1G')]:
    b+=line(xr(r),Y0,xr(r),Y1,GRID,1)+t(xr(r),Y0+14,lab,11,MUTED)
for k in [1,3,10,30,100]:
    b+=line(X0,yr(k),X1,yr(k),GRID,1)+t(X0-4,yr(k)+4,f'{k} km',11,MUTED,'end')
pts=[('LoRa C2, low rate',0.002,30,TEAL),('900 MHz telemetry',0.06,20,TEAL),('ELRS 2.4 GHz',0.02,10,BLUE),('Analog video',3,3,AMBER),('Digital HD video',30,8,AMBER),('MANET data radio',8,4.5,RED),('Wi-Fi',200,0.4,MUTED)]
for n,r,k,c in pts:
    end=n.startswith('MANET') or n.startswith('Wi-Fi')
    b+=f"<circle cx='{xr(r):.1f}' cy='{yr(k):.1f}' r='6' fill='{c}'/>"+t(xr(r)+(-9 if end else 9),yr(k)+4,n,11,c,'end' if end else 'start','700')
b+=t(320,252,'Illustrative positions with good antennas and line of sight; real range depends on the whole link budget.',11,MUTED)
G['rangerate']=svg(640,264,b,'Range against data rate for drone link types')

# --- m10 repeater blocks
b=t(320,24,'Repeater layouts',14,INK,'middle','700')
b+=t(160,50,'Duplex repeater, one antenna',12,INK,'middle','700')
b+=lbl(20,98,80,44,'Duplexer','notches',TEAL)+line(60,98,60,78,TEAL,2)+line(46,78,74,78,TEAL,3)+t(60,68,'one antenna',11,TEAL)
b+=lbl(125,62,84,40,'Receiver','f_rx',BLUE)+lbl(125,138,84,40,'Transmitter','f_tx',AMBER)+lbl(232,98,86,44,'Controller','audio, tones',MUTED)
b+=line(100,112,125,88,BLUE,1.5,arrow=True)+line(125,156,100,130,AMBER,1.5,arrow=True)+line(209,82,232,110,INK,1.5,arrow=True)+line(232,130,209,156,INK,1.5,arrow=True)
b+=t(160,196,'needs about 70 to 90 dB isolation at VHF/UHF',11,MUTED)
b+=t(480,50,'Cross-band repeater',12,INK,'middle','700')
b+=lbl(350,70,110,40,'VHF receiver','users talk in',BLUE)+lbl(350,130,110,40,'UHF transmitter','users hear on',AMBER)
b+=line(460,90,520,90,BLUE,2)+line(520,90,520,70,BLUE,2)+line(510,70,530,70,BLUE,3)+line(460,150,560,150,AMBER,2)+line(560,150,560,120,AMBER,2)+line(552,120,568,120,AMBER,3)
b+=line(405,110,405,128,INK,1.5,arrow=True)
b+=t(480,196,'two antennas, simple filters',11,MUTED)
b+=t(320,224,'Split-site: receiver on one hill, transmitter on another, joined by a link. The distance gives the isolation.',11,MUTED)
G['repblocks']=svg(640,238,b,'Duplex repeater and cross-band repeater block diagrams')

# --- m11 handoff timeline
b=t(320,24,'Continuous coverage with two free-flying drones',14,INK,'middle','700')
X=lambda m:60+m*5.4
for m in range(0,101,20): b+=line(X(m),48,X(m),170,GRID,1)+t(X(m),186,f'{m} min',11,MUTED)
def bar(y,a,c,name,segs):
    s=t(54,y+15,name,12,c,'end','700')
    for s0,s1,k in segs:
        col={'on':c,'trans':AMBER,'chg':GRID}[k]
        s+=f"<rect x='{X(s0):.1f}' y='{y}' width='{X(s1)-X(s0):.1f}' height='22' fill='{col}'/>"
    return s
b+=bar(60,0,BLUE,'Drone A',[(0,30,'on'),(30,35,'trans'),(35,55,'chg'),(55,60,'trans'),(60,90,'on'),(90,95,'trans')])
b+=bar(100,0,TEAL,'Drone B',[(25,30,'trans'),(30,60,'on'),(60,65,'trans'),(65,85,'chg'),(85,90,'trans'),(90,100,'on')])
b+=f"<rect x='60' y='140' width='14' height='12' fill='{AMBER}'/>"+t(80,150,'transit and overlap',11,MUTED,'start')+f"<rect x='220' y='140' width='14' height='12' fill='{GRID}'/>"+t(240,150,'battery swap or charge',11,MUTED,'start')
b+=t(320,212,'The relieving drone arrives and goes live before the first one leaves. Plan the overlap, not just the flight time.',11,MUTED)
G['handoff']=svg(640,226,b,'Handoff timeline for two relay drones')

# --- m12 TDMA slots
b=t(320,24,'A shared mesh channel: every node gets slots in turn',14,INK,'middle','700')
cols=[BLUE,TEAL,AMBER,RED]
for i in range(16):
    c=cols[i%4]; b+=f"<rect x='{40+i*35}' y='50' width='32' height='34' fill='{c}'/>"+t(56+i*35,72,'ABCD'[i%4],12,'#ffffff','middle','700')
b+=line(40,100,180,100,INK,1.5,arrow=True,both=True)+t(110,116,'one frame',11,MUTED)
b+=t(320,146,'Relay traffic from A to D through B and C uses three slots for one packet,',12,INK)
b+=t(320,164,'so the end-to-end rate is about a third of one hop (more hops, less each).',12,INK)
b+=drone(120,210,0.7,BLUE)+drone(260,210,0.7,TEAL)+drone(400,210,0.7,AMBER)+drone(540,210,0.7,RED)
b+=line(142,210,236,210,INK,1.5,arrow=True)+line(282,210,376,210,INK,1.5,arrow=True)+line(422,210,516,210,INK,1.5,arrow=True)
for x,n in [(120,'A'),(260,'B'),(400,'C'),(540,'D')]: b+=t(x,244,n,12,INK,'middle','700')
G['tdma']=svg(640,258,b,'Time slots on a shared mesh channel')

# --- m13 defense layers
b=t(320,24,'Layers that keep a link alive in a crowded or hostile band',14,INK,'middle','700')
layers=[('Plan: survey, margin, channel plan',MUTED),('Geometry: height, position, directional ground antenna',TEAL),('Waveform: spreading, hopping, FEC, lower rate',BLUE),('Diversity: second band, second path, cellular or mesh',AMBER),('Safe lost-link behavior and onboard autonomy',RED)]
for i,(n,c) in enumerate(layers):
    w=580-i*55; x=320-w/2; y=46+i*36
    b+=f"<rect x='{x}' y='{y}' width='{w}' height='30' rx='6' fill='{c}' opacity='0.9'/>"+t(320,y+19,n,12,'#ffffff','middle','700')
b+=t(320,240,'Each layer catches what the one above misses. The last layer assumes all the others failed.',11,MUTED)
G['defense']=svg(640,252,b,'Defensive layers for a drone link')

# --- m14 rules map
b=t(320,24,'Which rules apply where (United States)',14,INK,'middle','700')
rows=[('Part 15','Unlicensed: 900 MHz, 2.4 GHz, 5.8 GHz ISM/U-NII','Certified gear, power limits, no protection',TEAL),
      ('Part 97','Amateur: 2 m, 70 cm, 23 cm, 5.8 GHz ham','License, ID, no encryption, no business use',BLUE),
      ('Part 90','Land mobile: public safety and business VHF/UHF','Licensed frequency, certified radio',AMBER),
      ('Part 88','5030 to 5091 MHz UAS control band','New service for C2 links',MUTED),
      ('Part 107 (FAA)','The aircraft and the pilot','Line of sight, 400 ft, waivers',RED)]
for i,(p,a,c2,col) in enumerate(rows):
    y=44+i*40
    b+=f"<rect x='20' y='{y}' width='110' height='32' rx='6' fill='{col}'/>"+t(75,y+20,p,12,'#ffffff','middle','700')+t(142,y+14,a,12,INK,'start','700')+t(142,y+28,c2,11,MUTED,'start')
b+=t(320,258,'FCC rules govern the radio; FAA rules govern the aircraft. A repeater drone needs both to be right.',11,MUTED)
G['rules']=svg(640,270,b,'Map of FCC and FAA rule parts for drone radios')

# --- m15 test setups
b=t(320,24,'Two bench setups you can build',14,INK,'middle','700')
b+=t(160,50,'Conducted sensitivity test',12,INK,'middle','700')
b+=lbl(20,70,80,40,'Transmitter','set power',AMBER)+lbl(120,70,80,40,'Attenuators','up to 120 dB',MUTED)+lbl(220,70,80,40,'Receiver','watch link',BLUE)
b+=line(100,90,120,90,INK,1.5,arrow=True)+line(200,90,220,90,INK,1.5,arrow=True)
b+=t(160,134,'Add attenuation until the link fails:',11,MUTED)+t(160,148,'that is sensitivity, without the sky',11,MUTED)
b+=t(480,50,'Self-noise (desense) test',12,INK,'middle','700')
b+=lbl(330,70,120,40,'Drone','motors on, no props',INK)+lbl(480,70,130,40,'SDR or analyzer','near each antenna',BLUE)
b+=line(450,90,480,90,INK,1.5,arrow=True)
b+=t(480,134,'Compare the noise floor with the drone off,',11,MUTED)+t(480,148,'powered, motors spinning, video on',11,MUTED)
b+=t(320,184,'Never transmit into a receiver or analyzer input without enough attenuation; check its maximum input.',11,RED)
G['testsetup']=svg(640,198,b,'Bench test setups for sensitivity and self-noise')

for k,v in G.items():
    open(os.path.join(OUT,k+'.svg'),'w').write(v)
print('wrote',len(G),'figures')

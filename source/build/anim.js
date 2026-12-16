
// ---------- animated explainers ----------
const AN={};
const seg=(p,a,b)=>cl((p-a)/(b-a),0,1),ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2,lerp=(a,b,t)=>a+(b-a)*t;
const drone=(x,y,c='wf1')=>`<rect x="${x-9}" y="${y-3}" width="18" height="6" rx="2" class="${c}"/><circle cx="${x-11}" cy="${y-6}" r="4.5" class="wgrid"/><circle cx="${x+11}" cy="${y-6}" r="4.5" class="wgrid"/>`;
const tower=(x,y)=>`<polygon points="${x},${y-26} ${x-8},${y} ${x+8},${y}" class="wgrid"/>`+Ln(x,y-26,x,y-36,'wax',2);
const dot=(x,y,c='wf1',r=3.5)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" class="${c}"/>`;
const along=(x1,y1,x2,y2,f)=>[x1+(x2-x1)*f,y1+(y2-y1)*f];
const rnd=seed=>{let s=seed;return()=>(s=(s*16807)%2147483647)/2147483647};
const gauss=r=>Math.sqrt(-2*Math.log(r()+1e-12))*Math.cos(2*Math.PI*r());
const xmark=(x,y,s=8)=>Ln(x-s,y-s,x+s,y+s,'wbad',3)+Ln(x-s,y+s,x+s,y-s,'wbad',3);
function player(el,name,title,dur,draw){
 if(!el)return{draw,title,dur};
 el.innerHTML=`<div class="box abox"><div class="sechead" style="margin-top:0"><h3 style="margin:0"><span class="atag">Animation</span> ${title}</h3></div><div class="wsvg" data-svg></div><p class="acap" data-cap aria-live="polite"></p><div class="actl"><button class="pri" data-play>Play</button><button data-restart>Restart</button><input type="range" min="0" max="1000" value="0" data-scrub aria-label="Animation position"></div></div>`;
 let p=0,playing=false,last=0,raf=0;const box=$('[data-svg]',el),cap=$('[data-cap]',el),sc=$('[data-scrub]',el),pb=$('[data-play]',el);
 const render=()=>{let r;try{r=draw(p)}catch(e){r={svg:'',cap:'This animation could not draw.'}}box.innerHTML=sv(400,r.h||240,r.svg);if(cap.textContent!==r.cap)cap.textContent=r.cap;sc.value=Math.round(p*1000)};
 const stop=()=>{playing=false;cancelAnimationFrame(raf);pb.textContent=p>=1?'Replay':'Play'};
 const tick=t=>{if(!playing)return;if(last)p=Math.min(1,p+(t-last)/1000/dur);last=t;render();if(p>=1)stop();else raf=requestAnimationFrame(tick)};
 const start=()=>{if(p>=1)p=0;playing=true;last=0;pb.textContent='Pause';raf=requestAnimationFrame(tick)};
 pb.onclick=()=>playing?stop():start();
 $('[data-restart]',el).onclick=()=>{stop();p=0;render();start()};
 sc.oninput=()=>{stop();p=sc.value/1000;render()};
 if('IntersectionObserver'in window)new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting&&playing)stop()})).observe(el);
 render();
}
// m01 three links and failsafe
AN.linkstack=el=>player(el,'linkstack','Three links, one drone, and a failsafe',16,p=>{
 const out=p<.45?ease(seg(p,0,.45)):p<.75?1:1-ease(seg(p,.75,1)),dx=110+out*240,dy=70,gx=40,gy=205;
 const vid=!(p>.28&&p<.88),c2=!(p>.45&&p<.8);let s=Ln(10,205,390,205,'wax',1.5)+tower(gx,gy)+drone(dx,dy);
 const L=[['Control up','wl1',-6,1,c2],['Telemetry both ways','wl3',0,0,c2],['Video down','wl2',6,-1,vid]];
 L.forEach(([n,c,o,dir,ok],i)=>{const x1=gx+6,y1=gy-34+o,x2=dx,y2=dy+6+o;
  s+=Ln(x1,y1,x2,y2,ok?c:'wbad',ok?2:1.5,ok?'':'4 4');
  if(ok)for(let k=0;k<3;k++){let f=((p*14+k/3+i*.11)%1);if(dir<0)f=1-f;if(dir===0&&k===1)f=1-f;const q=along(x1,y1,x2,y2,f);s+=dot(q[0],q[1],c.replace('wl','wf').replace('wf3','wf3').replace('wf4','wf1'))}
  s+=Ln(250,18+i*16,268,18+i*16,c,3)+T(272,22+i*16,n,'wt','start',11)});
 if(!c2){const left=Math.max(0,1-seg(p,.45,.58));s+=T(dx,dy-20,left>0?'failsafe in '+fx1(left*2,1)+' s':'returning home','wtb','middle',11)}
 const cap=p<.28?'Control goes up, telemetry goes both ways, video comes down: three links, often on three bands.':p<.45?'The drone flies out. The wide video link has the least margin, so it breaks up first.':p<.58?'Now the control and telemetry link (C2) drops. The flight controller starts its failsafe timer.':p<.8?'Failsafe fires and the drone flies itself home. It needs GPS for this, not the radio.':'Closer in, control comes back first, then video, and you have the drone again.';
 return{svg:s,cap}});
// m02 wavelength shrinks with frequency
AN.wavelen=el=>player(el,'wavelen','Higher frequency, shorter wave, smaller antenna',14,p=>{
 const F=[146,433,915,2440,5800],k=p*(F.length-1),i=Math.min(F.length-2,Math.floor(k)),t=k-i,f=Math.pow(10,lerp(lg(F[i]),lg(F[i+1]),ease(t)));
 const lam=300/f,ppm=170;let pts=[];for(let j=0;j<=720;j++){const x=j/720*2;pts.push([20+x*ppm,90-38*Math.sin(2*Math.PI*x/lam-p*40)])}
 let s=Ln(20,90,360,90,'wgr')+Pl(pts,'wl1',1.6)+Ln(20,150,360,150,'wax')+T(20,166,'0','wt','middle',11)+T(190,166,'1 m','wt','middle',11)+T(360,166,'2 m','wt','middle',11);
 [0,1,2].forEach(m=>s+=Ln(20+m*ppm,146,20+m*ppm,154,'wax'));
 const q=lam/4*0.95;s+=Ln(60,225,60,225-Math.max(q*ppm,1.5),'wl2',5)+Ln(52,225,68,225,'wax',2)+T(76,215,'quarter-wave whip, to scale: '+(q>=1?fx1(q,2)+' m':fx1(q*100,1)+' cm'),'wtl2','start',12);
 s+=T(200,22,fx1(f>=1000?f/1000:f,f>=1000?2:0)+(f>=1000?' GHz':' MHz')+'   λ = '+(lam>=1?fx1(lam,2)+' m':fx1(lam*100,1)+' cm'),'wt','middle',14);
 const cap=f<300?'VHF: waves about 2 m long. Big antennas, and the wave bends round hills and through trees well.':f<1200?'Sub-GHz (433 and 915 MHz) is the long-range control band: a 33 cm wave that copes with foliage.':f<4000?'2.4 GHz: 12 cm wave. Small antennas, more bandwidth, more loss in trees and people.':'5.8 GHz: 5 cm wave. Tiny antennas and wide video channels, but the shortest reach through clutter.';
 return{svg:s,cap}});
// m03 link budget staircase
AN.dbstair=el=>player(el,'dbstair','Walk a link budget one step at a time',14,p=>{
 const st=[['Radio output',20],['Cable, connectors',-2],['Transmit antenna',3],['Free space, 2 km at 2.4 GHz',-106.2],['Receive antenna',2],['Receive cable',-1]];
 const n=st.length,k=Math.min(n,Math.floor(p*(n+1.5))),fr=frame(400,240,{l:46,r:12,t:14,b:46},[0,n],[-110,30],0,[],[-100,-80,-60,-40,-20,0,20],'','dBm');let s=fr.s,v=0,x0=fr.X(0);
 for(let i=0;i<k;i++){const a=v;v+=st[i][1];const xa=fr.X(i),xb=fr.X(i+1);if(i>0)s+=Ln(xa,fr.Y(a),xa,fr.Y(v),st[i][1]<0?'wbad':'wl4',2.5);s+=Ln(xa,fr.Y(v),xb,fr.Y(v),'wl1',3);s+=T((xa+xb)/2,fr.Y(v)-6,fx1(v,1),'wt','middle',11);s+=T((xa+xb)/2,232,i+1,'wt','middle',11)}
 if(k>=n){s+=Ln(x0,fr.Y(-101),fr.X(n),fr.Y(-101),'wbad',1.5,'5 4')+T(fr.X(n)-2,fr.Y(-101)+14,'sensitivity −101 dBm','wtb','end',11);const xe=fr.X(n)-20;s+=Ln(xe,fr.Y(v),xe,fr.Y(-101),'wl3',2)+T(xe-4,(fr.Y(v)+fr.Y(-101))/2+4,'margin','wtl3','end',11)}
 const cap=k===0?'Start with the radio\'s output power in dBm, then add every gain and subtract every loss.':k<=n?`Step ${k}: ${st[k-1][0]} (${st[k-1][1]>0?'+':''}${st[k-1][1]} dB). Running total ${fx1(v,1)} dBm${k===3?', which is the EIRP':''}.`:`Arrives at ${fx1(v,1)} dBm. The receiver needs −101 dBm, so the fade margin is ${fx1(v+101,1)} dB.`;
 return{svg:s,cap}});
// m04 Fresnel zone as the drone flies past a hill
AN.fresnelfly=el=>player(el,'fresnelfly','Line of sight is not enough: the Fresnel zone',16,p=>{
 const D=lerp(1.2,4,ease(p)),h1=2,h2=60,dh=1,hh=25,lam=0.123,f=2.44,X=d=>30+d/4.2*350,Y=h=>200-h*1.6;
 const los=d=>h1+(h2-h1)*d/D,r=d=>d<=0||d>=D?0:17.32*Math.sqrt(d*(D-d)/(f*D));let up=[],dn=[];
 for(let j=0;j<=60;j++){const d=j/60*D;up.push([X(d),Y(los(d)+r(d))]);dn.push([X(d),Y(los(d)-r(d))])}
 let s=`<polygon points="${up.concat(dn.reverse()).map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}" class="wzone"/>`;
 s+=`<path d="M${X(0.55)},200 Q${X(dh)},${Y(hh*2)} ${X(1.45)},200 Z" class="whill"/>`+Ln(10,200,390,200,'wax',1.5)+tower(X(0),200)+drone(X(D),Y(h2));
 const cl_=los(dh)-hh,rr=r(dh),pct=cl_/rr*100,v=-cl_*Math.sqrt(2/lam*(1/(dh*1000)+1/((D-dh)*1000))),J=v>-0.78?6.9+20*lg(Math.sqrt((v-.1)**2+1)+v-.1):0;
 s+=Ln(X(0),Y(h1),X(D),Y(h2),cl_<0?'wbad':'wl1',1.8)+T(200,232,`${fx1(D,1)} km out · ${fx1(Math.max(pct,0),0)}% of the zone clear · extra loss ${fx1(Math.max(J,0),1)} dB`,'wt','middle',12);
 const cap=pct>=60?'The football-shaped zone around the path carries most of the energy. The hill is well clear of it, so no extra loss.':cl_>0?'You can still see the drone, but the hill is inside the Fresnel zone. Below about 60% clearance the loss starts to climb.':'The hill now cuts the straight line. Diffraction loss grows quickly: climb, or move the ground antenna up or sideways.';
 return{svg:s,cap}});
// m04 / m07 two-ray nulls
AN.multipath=el=>player(el,'multipath','The ground bounce: nulls, then 12 dB per doubling',16,p=>{
 const lam=0.123,h1=2,h2=50,d0=50,d1=10000,d=Math.pow(10,lerp(lg(d0),lg(d1),p)),fs=x=>20*lg(x/1000)+20*lg(2440)+32.44;
 const rx=x=>20-fs(x)+20*lg(Math.max(Math.abs(2*Math.sin(2*Math.PI*h1*h2/(lam*x))),0.03));
 const sx=x=>30+lg(x/d0)/lg(d1/d0)*350;let s=Ln(10,80,390,80,'wax',1.5)+tower(30,80);const dX=sx(d),dY=20,bx=30+(dX-30)*h1/(h1+h2*0.06);
 s+=drone(dX,dY)+Ln(30,48,dX,dY+4,'wl1',1.8)+Pl([[30,48],[Math.min(bx+(dX-30)*0.35,dX),80],[dX,dY+4]],'wl2',1.5);
 const fr=frame(400,240,{l:46,r:12,t:106,b:30},[d0,d1],[-130,-40],1,[50,100,200,500,1000,2000,5000,10000],[-130,-110,-90,-70,-50],'Distance (m, log)','dBm');s+=fr.s;
 let a=[],b=[];for(let j=0;j<=300;j++){const x=Math.pow(10,lerp(lg(d0),lg(d1),j/300));if(x>d)break;a.push([fr.X(x),fr.Y(cl(rx(x),-130,-40))]);b.push([fr.X(x),fr.Y(cl(20-fs(x),-130,-40))])}
 if(a.length>1)s+=Pl(b,'wmk',1.2)+Pl(a,'wl2',1.8);s+=T(fr.X(50),100,'grey: free space · orange: with ground bounce','wt','start',11);
 const bn=2*h1*h2/lam,bp=4*h1*h2/lam,cap=d<bn*0.8?'Close in, the direct and ground-bounce waves slide in and out of phase. Each crossing is a deep null of 20 dB or more.':d<bp*1.15?`The last null sits near ${fx1(bn/1000,1)} km and the last peak, the breakpoint, near ${fx1(bp/1000,1)} km (4·h1·h2/λ). Raise either antenna and both move out.`:'Past the breakpoint the two waves nearly cancel, so loss grows 12 dB per doubling instead of 6. That is where long, low links fade out.';
 return{svg:s,cap}});
// m05 polarization during a roll
AN.polrot=el=>player(el,'polrot','Roll the drone: linear against circular antennas',12,p=>{
 const th=p*180,rad=th*Math.PI/180,lin=Math.min(30,-20*lg(Math.max(Math.abs(Math.cos(rad)),1e-3)));
 let s=Ln(60,40,60,120,'wl1',4)+T(60,140,'ground','wt','middle',11)+`<g transform="rotate(${th.toFixed(1)} 160 80)">${Ln(160,40,160,120,'wl2',4)}</g>`+T(160,140,'drone, rolled '+fx1(th,0)+'°','wt','middle',11);
 const bars=[['Linear to linear',lin,'wf2'],['Circular to circular, same hand',0,'wf1'],['Linear to circular',3,'wf1']];
 bars.forEach(([n,v,c],i)=>{const y=40+i*38;s+=T(230,y,n,'wt','start',11)+`<rect x="230" y="${y+5}" width="${(v/30*150).toFixed(1)}" height="12" class="${c}"/>`+T(236+v/30*150,y+15,'−'+fx1(v,v<10?1:0)+' dB','wt','start',11)});
 s+=T(200,196,'Polarization loss only.','wt','middle',11)+T(200,212,'Real cross-pol isolation tops out near 20 to 30 dB.','wt','middle',11);
 const cap=th<30?'Two vertical whips, lined up: no polarization loss.':th<70?`At ${fx1(th,0)}° the linear pair already loses ${fx1(lin,1)} dB. Circular antennas do not care about roll.`:th<110?'Knife-edge or 90° bank: the linear pair can lose 20 dB or more. This is why FPV video uses circular antennas.':'Back toward level, the linear link recovers. Circular-to-linear always costs about 3 dB, at any angle.';
 return{svg:s,cap}});
// m06 superhet signal path
AN.superhet=el=>player(el,'superhet','Inside a receiver: follow the signal',15,p=>{
 const B=[['Antenna',36],['LNA',112],['Mixer',188],['IF filter',264],['Demod',340]],k=Math.min(4,Math.floor(p*5));let s='';
 B.forEach(([n,x],i)=>{s+=`<rect x="${x-30}" y="28" width="60" height="30" rx="6" class="${i===k?'wzone':'wgrid'}"/>`+T(x,48,n,'wt','middle',11);if(i<4)s+=Ln(x+30,43,B[i+1][1]-30,43,'wax',1.5)});
 s+=`<circle cx="188" cy="86" r="11" class="wgrid"/>`+T(188,90,'LO','wt','middle',10)+Ln(188,75,188,58,'wax',1.5);const f=seg(p*5-k,0,1),q=along(B[k][1],43,k<4?B[k+1][1]:B[k][1]+30,43,f);s+=dot(q[0],q[1],'wf2',5);
 const fr=frame(400,240,{l:40,r:12,t:110,b:26},[0,10],[0,60],0,[],[],k<2?'Frequency (around 2.44 GHz)':'Frequency (intermediate frequency)','dB');s+=fr.s;
 const nf=k===0?8:k===1?26:k===2?20:k===3?20:20,amp=[[5,k===0?18:k===1?38:32,'wf1'],[3,k===0?30:k===1?50:k===2?44:k===3?14:0,'wf2'],[7.3,k===0?26:k===1?46:k===2?40:k===3?12:0,'wf2']];
 s+=`<rect x="${fr.X(0)}" y="${fr.Y(nf)}" width="${fr.X(10)-fr.X(0)}" height="${fr.Y(0)-fr.Y(nf)}" class="wband"/>`;
 amp.forEach(([x,h,c])=>{if(h>nf)s+=`<rect x="${fr.X(x)-5}" y="${fr.Y(h)}" width="10" height="${fr.Y(nf)-fr.Y(h)}" class="${c}"/>`});
 if(k===3)s+=Pl([[fr.X(3.8),fr.Y(0)],[fr.X(4.4),fr.Y(55)],[fr.X(5.6),fr.Y(55)],[fr.X(6.2),fr.Y(0)]],'wl3',2);
 s+=T(fr.X(5),fr.Y(nf)+12,'noise','wt','middle',10)+T(fr.X(5),fr.Y(amp[0][1])-6,'wanted','wtl1','middle',10);
 const cap=['The antenna hears the wanted signal plus stronger neighbours, all just above the noise.','The low-noise amplifier lifts everything by about 20 dB. Its noise figure sets how much noise it adds: this stage decides sensitivity.','The mixer multiplies by the local oscillator and shifts the whole picture down to a fixed intermediate frequency.','A sharp filter at that one frequency keeps the wanted channel and throws the neighbours away. This is selectivity.','Only the wanted signal reaches the demodulator, which turns it back into bits.'][k];
 return{svg:s,cap}});
// m08 constellations
AN.qambuild=el=>player(el,'qambuild','More points, more bits, more signal needed',16,p=>{
 const M=[['BPSK',2,1,7],['QPSK',4,2,10],['16-QAM',16,4,17],['64-QAM',64,6,23]],k=Math.min(3,Math.floor(p*4)),[nm,n,bits,req]=M[k],snr=18;
 let pts=[];if(n===2)pts=[[-1,0],[1,0]];else{const m=Math.sqrt(n);for(let i=0;i<m;i++)for(let j=0;j<m;j++)pts.push([2*i-m+1,2*j-m+1])}
 const pw=pts.reduce((a,q)=>a+q[0]**2+q[1]**2,0)/pts.length,sc=1/Math.sqrt(pw),sg=Math.sqrt(Math.pow(10,-snr/10)/2),r=rnd(7+k),S=80/1.45;
 let s=`<rect x="20" y="20" width="200" height="200" class="wgrid"/>`+Ln(120,20,120,220,'wgr')+Ln(20,120,220,120,'wgr');const shown=Math.max(1,Math.round(seg(p*4-k,0,.8)*12));
 pts.forEach(q=>{for(let j=0;j<shown;j++){const x=q[0]*sc+sg*gauss(r),y=q[1]*sc+sg*gauss(r);s+=dot(120+x*S,120-y*S,'wdot',2.2)}s+=dot(120+q[0]*sc*S,120-q[1]*sc*S,'wf2',2.2)});
 const ok=snr>=req;s+=T(240,40,nm,'wt','start',16)+T(240,66,bits+' bits per symbol','wt','start',12)+T(240,88,'needs about '+req+' dB SNR','wt','start',12)+T(240,110,'this link: '+snr+' dB','wt','start',12)+T(240,140,ok?'works':'too many errors',ok?'wtl4':'wtb','start',14);
 const cap=ok?`${nm} at ${snr} dB SNR: the noise clouds stay apart, so the receiver picks the right point almost every time.`:`${nm} at ${snr} dB SNR: the clouds touch, so the receiver guesses wrong. Radios step back down to a smaller constellation when the link weakens.`;
 return{svg:s,cap}});
// m08 LoRa chirps
AN.chirp=el=>player(el,'chirp','How LoRa hides data in chirps',16,p=>{
 const sy=[['up',0],['up',0],['up',0],['up',0],['up',0],['up',0],['dn',0],['dn',0],['d',0.3],['d',0.72],['d',0.1]],N=sy.length,X=t=>30+t/N*360,Y=f=>190-f*150;
 let s=Ln(30,190,390,190,'wax',1.5)+Ln(30,40,30,190,'wax',1.5)+T(16,115,'freq','wt','middle',11)+T(210,210,'time','wt','middle',11);const tn=p*N;
 sy.forEach(([k,o],i)=>{const a=i,b=Math.min(i+1,tn);if(b<=a)return;let pts=[],pf=-1;const st=80;for(let j=0;j<=st;j++){const t=a+(b-a)*j/st,u=t-i,f=k==='dn'?1-u:k==='up'?u:(u+o)%1;if(k==='d'&&pf>=0&&f<pf){pts.push([X(t),Y(1)]);s+=Pl(pts,'wl2',1.8);pts=[[X(t),Y(0)]]}pts.push([X(t),Y(f)]);pf=f}
  s+=Pl(pts,k==='d'?'wl2':k==='dn'?'wl3':'wl1',1.8);if(k==='d'&&tn>i+.2)s+=T(X(i+.5),Y(0)+14,Math.round(o*128),'wtl2','middle',10)});
 s+=T(X(3),30,'preamble','wtl1','middle',11)+T(X(7),30,'sync','wtl3','middle',11)+T(X(9.5),30,'data','wtl2','middle',11);
 const cap=tn<6?'Preamble: identical rising chirps let the receiver lock on, even when the signal is below the noise.':tn<8?'Falling chirps mark exactly where the data starts.':'Each data chirp starts at a different frequency and wraps round. The starting point is the data: at SF7 there are 128 possible starts, so 7 bits per chirp.';
 return{svg:s,cap}});
// m09 / m13 frequency hopping vs a fixed interferer
AN.fhss=el=>player(el,'fhss','Frequency hopping around a jammed channel',14,p=>{
 const ch=12,sl=24,cw=14,chh=12,x0=40,y0=30,seq=[3,9,1,6,11,4,0,7,2,10,5,8,9,2,6,0,11,3,7,1,10,4,8,5],bad=[4,5],n=Math.floor(p*(sl+1));let s='',lost=0;
 bad.forEach(c=>s+=`<rect x="${x0}" y="${y0+(ch-1-c)*chh}" width="${sl*cw}" height="${chh}" class="wcone"/>`);
 for(let i=0;i<=sl;i++)s+=Ln(x0+i*cw,y0,x0+i*cw,y0+ch*chh,'wgr',.5);for(let c=0;c<=ch;c++)s+=Ln(x0,y0+c*chh,x0+sl*cw,y0+c*chh,'wgr',.5);
 for(let i=0;i<Math.min(n,sl);i++){const c=seq[i],x=x0+i*cw,y=y0+(ch-1-c)*chh,hit=bad.includes(c);if(hit)lost++;s+=`<rect x="${x+1.5}" y="${y+1.5}" width="${cw-3}" height="${chh-3}" rx="2" class="${hit?'wf2':'wf1'}"/>`;if(hit)s+=xmark(x+cw/2,y+chh/2,4)}
 s+=T(x0-6,y0+8,'ch 12','wt','end',10)+T(x0-6,y0+ch*chh,'ch 1','wt','end',10)+T(x0+sl*cw/2,y0+ch*chh+16,'time: one packet per slot','wt','middle',11)+T(x0+sl*cw,y0+ch*chh+16,'','wt');
 s+=T(200,222,`sent ${Math.min(n,sl)}   lost ${lost}`,'wt','middle',13);
 const cap=n<6?'The radio jumps to a new channel for every packet, in an order only it and the receiver know.':n<sl?'A fixed transmitter blocks two channels (red band). Only packets that land there are lost.':`Only ${lost} of ${sl} packets lost. Coding and retries cover that, so control continues where a fixed-channel link would be cut.`;
 return{svg:s,cap}});
// m10 relay half duplex vs crossband
AN.relayflow=el=>player(el,'relayflow','Why a one-radio relay halves your data rate',16,p=>{
 const G=[40,110],R=[200,50],F=[360,110],two=p>=.5,q=two?seg(p,.5,1):seg(p,0,.5);let s=tower(G[0],G[1]+20)+tower(F[0],F[1]+20)+drone(R[0],R[1]);
 s+=Ln(G[0],G[1]-16,R[0],R[1]+4,'wl1',1.5,'3 3')+Ln(R[0],R[1]+4,F[0],F[1]-16,two?'wl3':'wl1',1.5,'3 3');
 const slots=8,ty=170,tw=40;for(let i=0;i<slots;i++){s+=`<rect x="${40+i*tw}" y="${ty}" width="${tw-2}" height="14" class="wgrid"/>`;if(two)s+=`<rect x="${40+i*tw}" y="${ty+18}" width="${tw-2}" height="14" class="wgrid"/>`}
 const cur=Math.floor(q*slots);for(let i=0;i<=Math.min(cur,slots-1);i++){if(!two)s+=`<rect x="${41+i*tw}" y="${ty+1}" width="${tw-4}" height="12" class="${i%2?'wf2':'wf1'}"/>`;else s+=`<rect x="${41+i*tw}" y="${ty+1}" width="${tw-4}" height="12" class="wf1"/><rect x="${41+i*tw}" y="${ty+19}" width="${tw-4}" height="12" class="wf2"/>`}
 s+=T(36,ty+11,two?'hop 1':'shared','wt','end',10)+(two?T(36,ty+29,'hop 2','wt','end',10):'');const fi=(q*slots)%1;
 if(!two){const pk=along(...(cur%2?R:G),...(cur%2?F:G.map((v,i)=>R[i])),fi);s+=dot(pk[0],pk[1],cur%2?'wf2':'wf1',5)}else{const a=along(...G,...R,fi),b=along(...R,...F,fi);s+=dot(a[0],a[1],'wf1',5)+dot(b[0],b[1],'wf2',5)}
 s+=T(200,232,two?'delivered: one packet per slot (full rate)':'delivered: one packet per two slots (half rate)','wt','middle',12);
 const cap=two?'Two radios on separate bands, like a crossband repeater, receive and send at once, so the full rate passes through. The cost: enough antenna isolation so the transmitter does not deafen the receiver.':'One radio on one channel must listen, then repeat. Every packet uses two slots, so throughput halves, and each extra hop cuts it again (1/n).';
 return{svg:s,cap}});
// m11 repeater drone climbing
AN.coverclimb=el=>player(el,'coverclimb','Climb the repeater drone: coverage against dead zone',15,p=>{
 const h=lerp(10,400,ease(p)),hz=4.12*(Math.sqrt(h)+Math.sqrt(1.5)),lim=40,cov=Math.min(hz,lim),cone=h*Math.tan(15*Math.PI/180),K=170/90,y=60+(1-h/400)*90;
 let s=Ln(20,180,380,180,'wax',1.5)+`<polygon points="200,${y+4} ${200-cov*K},180 ${200+cov*K},180" class="wzone"/>`;const cw=Math.max(cone/1000*K*8,1);
 s+=`<polygon points="200,${y+4} ${200-cw},180 ${200+cw},180" class="wcone"/>`+drone(200,y)+Ln(200-lim*K,186,200+lim*K,186,'wl3',1.5,'4 3');
 s+=T(200,202,'link-budget limit: '+lim+' km to a handheld','wtl3','middle',11)+T(200+cov*K,172,fx1(cov,0)+' km','wt','end',11)+T(200,224,`height ${fx1(h,0)} m · horizon ${fx1(hz,0)} km · dead zone ${fx1(cone,0)} m (drawn 8x wider)`,'wt','middle',11);
 const cap=hz<lim?`At ${fx1(h,0)} m the radio horizon (${fx1(hz,0)} km) sets coverage. Every metre of climb still pays.`:`Above about 70 m the handhelds' link budget, not the horizon, sets coverage. More height now mostly widens the dead zone under the drone and costs battery.`;
 return{svg:s,cap}});
// m12 mesh self-healing
AN.meshheal=el=>player(el,'meshheal','A mesh routes around a lost node',15,p=>{
 const N={A:[40,120],B:[130,60],C:[130,180],D:[240,60],E:[240,180],F:[350,120]},Ed=['AB','AC','BC','BD','CE','DE','DF','EF'],dead=p>=.4,heal=p>=.58;
 const route=heal?'ACEF':'ABDF';let s='';Ed.forEach(e=>{if(dead&&e.includes('D'))return;const a=N[e[0]],b=N[e[1]];s+=Ln(a[0],a[1],b[0],b[1],'wgr',1.5)});
 if(!dead||heal)for(let i=0;i<3;i++){const a=N[route[i]],b=N[route[i+1]];s+=Ln(a[0],a[1],b[0],b[1],'wl1',3)}
 Object.entries(N).forEach(([k,[x,y]])=>{s+=drone(x,y,k==='D'&&dead?'wf2':'wf1')+T(x,y+22,k,'wt','middle',12);if(k==='D'&&dead)s+=xmark(x,y,10)});
 if(!dead||heal){const f=(p*9)%1,seg3=Math.min(2,Math.floor(f*3)),a=N[route[seg3]],b=N[route[seg3+1]],q=along(...a,...b,(f*3)%1);s+=dot(q[0],q[1],'wf2',5)}
 if(dead&&!heal){const f=seg(p,.4,.58);['B','C','E'].forEach(k=>{s+=`<circle cx="${N[k][0]}" cy="${N[k][1]}" r="${(f*60).toFixed(1)}" class="wgrid" opacity="${(1-f).toFixed(2)}"/>`})}
 const cap=p<.4?'Traffic from A to F goes A, B, D, F: the best path the nodes know about.':!heal?'D goes down. Its neighbours stop hearing it, and the nodes swap route updates to find another way.':'Traffic now flows A, C, E, F. Nobody re-configured anything, but there was a gap while routes re-formed.';
 return{svg:s,cap}});
// m15 range walk-out
AN.rangewalk=el=>player(el,'rangewalk','A range test, from walk-out to prediction',16,p=>{
 const D=[50,100,200,400,800],R=[-48,-56,-65,-74,-84],att=10,sens=-105,mg=10,n_=Math.min(5,Math.floor(p/0.6*5)+(p>0?1:0)*0),fr=frame(400,240,{l:46,r:12,t:46,b:30},[50,10000],[-110,-30],1,[50,100,200,500,1000,2000,5000,10000],[-110,-90,-70,-50,-30],'Distance (m, log)','RSSI (dBm)');
 let s=fr.s;const wx=fr.X(Math.pow(10,lerp(lg(50),lg(800),seg(p,0,.6))));s+=Ln(fr.X(50),22,fr.X(10000),22,'wgr')+`<circle cx="${wx}" cy="16" r="4" class="wf3"/>`+Ln(wx,20,wx,30,'wax',2)+T(fr.X(50),40,'you walk out with the radio at 10 dB reduced power','wt','start',10);
 const shown=D.filter(d=>fr.X(d)<=wx+0.5).length;for(let i=0;i<shown;i++)s+=dot(fr.X(D[i]),fr.Y(R[i]),'wf1',4.5);
 const x=D.map(d=>10*lg(d/50)),mx=x.reduce((a,b)=>a+b)/5,my=R.reduce((a,b)=>a+b)/5;let sxy=0,sxx=0;x.forEach((v,i)=>{sxy+=(v-mx)*(R[i]-my);sxx+=(v-mx)**2});const sl=sxy/sxx,b=my-sl*mx,L=(d,o)=>b+o+sl*10*lg(d/50);
 const rng=50*Math.pow(10,(b+att-sens-mg)/(-10*sl));
 if(p>.65)s+=Pl([[fr.X(50),fr.Y(L(50,0))],[fr.X(800),fr.Y(L(800,0))]],'wl1',2);
 if(p>.8){const e=Math.min(10000,rng*1.3);s+=Pl([[fr.X(50),fr.Y(L(50,att))],[fr.X(e),fr.Y(cl(L(e,att),-110,-30))]],'wl2',2,'none')+Ln(fr.X(50),fr.Y(sens+mg),fr.X(10000),fr.Y(sens+mg),'wbad',1.5,'5 4')+T(fr.X(10000)-2,fr.Y(sens+mg)-4,'sensitivity + 10 dB margin','wtb','end',10);if(rng<10000)s+=Ln(fr.X(rng),fr.Y(sens+mg),fr.X(rng),fr.Y(-110),'wl2',1.5,'3 3')+T(fr.X(rng),fr.Y(-110)-4,fx1(rng/1000,1)+' km','wtl2','middle',11)}
 const cap=p<.6?'Walk the drone, or the ground radio, out at reduced power and log RSSI at doubling distances.':p<.8?`The fitted line falls ${fx1(-sl*3.01,1)} dB per doubling: a path-loss exponent of ${fx1(-sl,1)}, rougher than free space (2).`:`Add back the 10 dB and extend the line to sensitivity plus margin: about ${fx1(rng/1000,1)} km. Trust it only for the same heights and terrain.`;
 return{svg:s,cap}});

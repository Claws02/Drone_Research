// ---------- video lessons: narrated scene sequences that play offline ----------
const LD={};
// m08 adaptive MCS as the drone flies out
LD.mcs=p=>{
 const d=0.5*Math.pow(24,p),sn=x=>32-20*lg(x/0.5),snr=sn(d),M=[['64-QAM 5/6',65,25],['16-QAM 1/2',26,14],['QPSK 1/2',13,8],['BPSK 1/2',6.5,5]];
 const rate=x=>{const m=M.find(q=>sn(x)>=q[2]);return m?m[1]:0},cur=M.findIndex(q=>snr>=q[2]),ctl=snr+16+7.5;
 const fr=frame(400,240,{l:40,r:150,t:30,b:34},[0.5,12],[0,70],1,[0.5,1,2,4,8],[20,40,60],'Distance (km, log)','Mb/s');let s=fr.s,pts=[];
 for(let j=0;j<=160;j++){const x=0.5*Math.pow(d/0.5,j/160);pts.push([fr.X(x),fr.Y(rate(x))])}
 s+=Pl(pts,'wl1',2.5)+drone(fr.X(d),18)+Ln(fr.X(d),24,fr.X(d),fr.Y(0),'wgr',1,'3 3');
 M.forEach(([n,r,q],i)=>{const y=40+i*34,on=i===cur;s+=`<rect x="258" y="${y}" width="138" height="30" rx="6" class="${on?'wzone':'wgrid'}"/>`+T(266,y+13,n,on?'wtl1':'wt','start',12)+T(266,y+26,r+' Mb/s · needs '+q+' dB','wt','start',10)});
 s+=T(258,190,'video SNR '+fx1(snr,0)+' dB',cur<0?'wtb':'wt','start',12)+T(258,206,'control margin +'+fx1(ctl,0)+' dB','wtl4','start',12)+T(258,222,'typical figures','wt','start',10);
 return{svg:s,cap:cur<0?'Video lost; control still holds.':'Video at '+M[cur][0]}};
// m08 burst errors with and without interleaving
LD.fec=p=>{
 const il=p>=.5,q=il?seg(p,.5,1):seg(p,0,.5),cw=10,x0=20,B=[14,15,16,17,18,19],wp=i=>il?[i%6,Math.floor(i/6)]:[Math.floor(i/6),i%6];
 let s=T(200,18,il?'With interleaving':'Without interleaving','wt','middle',14)+T(x0,36,'sent over the air, left to right','wt','start',11);
 const nTx=Math.min(36,Math.floor(seg(q,0,.4)*37));
 for(let i=0;i<nTx;i++)s+=`<rect x="${x0+i*cw+1}" y="42" width="${cw-2}" height="14" rx="1.5" class="${wp(i)[0]%2?'wf2':'wf1'}"/>`;
 const hit=q>=.3;if(hit)s+=`<rect x="${x0+B[0]*cw-1}" y="38" width="${B.length*cw+2}" height="22" class="wcone"/>`+T(x0+17*cw,74,'fade burst: 6 bits lost','wtb','middle',11);
 if(q>=.5){const err=[0,0,0,0,0,0],bad={};B.forEach(i=>{const [w,k]=wp(i);err[w]++;bad[w+'-'+k]=1});
  s+=T(140,96,'received codewords (each can fix 1 error)','wt','start',11);
  for(let r=0;r<6;r++){const y=102+r*20;s+=T(132,y+11,'word '+'ABCDEF'[r],'wt','end',11);
   for(let c=0;c<6;c++){s+=`<rect x="${140+c*22}" y="${y}" width="18" height="14" rx="1.5" class="${r%2?'wf2':'wf1'}"/>`;if(bad[r+'-'+c])s+=xmark(149+c*22,y+7,5)}
   const n=err[r];s+=T(278,y+11,n===0?'clean':n===1?'1 error, fixed':n+' errors, lost',n<=1?'wtl4':'wtb','start',11)}
  s+=T(200,234,il?'All six words fixed':'Words C and D lost',il?'wtl4':'wtb','middle',13)}
 return{svg:s,cap:''}};
// m09 OFDM subcarriers and a frequency-selective fade
LD.ofdm=p=>{
 const n=24,x0=30,w=340,bw=w/n,base=170,H=110,dp=seg(p,.35,.5),c=15.2,g=k=>1-dp*0.92*Math.exp(-(((k-c)/1.4)**2)),fixed=p>=.7,shown=Math.min(n,Math.ceil(seg(p,0,.3)*n));
 let s=Ln(x0,base,x0+w,base,'wax',1.5)+T(200,base+16,'frequency, across one channel','wt','middle',11);let lost=0;
 if(dp>0){let pts=[];for(let j=0;j<=120;j++){const k=j/120*(n-1);pts.push([x0+(k+.5)*bw,base-H*g(k)-6])}s+=Pl(pts,'wl3',1.5)+T(x0+w,base-H-12,'channel response','wtl3','end',10)}
 for(let k=0;k<shown;k++){const gk=g(k),x=x0+k*bw+2,bad=gk<.45;if(bad)lost++;
  if(bad&&fixed)s+=`<rect x="${x}" y="${base-H*.9}" width="${bw-4}" height="${H*.9}" class="wzone"/>`;
  else s+=`<rect x="${x}" y="${(base-H*.9*gk).toFixed(1)}" width="${bw-4}" height="${(H*.9*gk).toFixed(1)}" class="${bad?'wf2':'wf1'}"/>`;
  if(bad&&!fixed)s+=xmark(x+(bw-4)/2,base-H*.9*gk-10,4)}
 const top=p<.35||!lost?shown+' subcarriers, each a slow symbol':!fixed?lost+' of 24 subcarriers faded':'FEC rebuilds the '+lost+' faded subcarriers';
 s+=T(200,22,top,fixed?'wtl4':lost?'wtb':'wt','middle',13);
 return{svg:s,cap:top}};
// m08 / m09 guard interval against a delayed echo
LD.cprefix=p=>{
 const tau=1.3*p,ppu=26,x0=40,gi=0.8,S=4,ok=tau<=gi+1e-9;
 const row=(y,sh,cls,lab)=>{let s=T(x0-4,y+13,lab,'wt','end',10);for(let k=0;k<3;k++){const x=x0+(k*S+sh)*ppu;s+=`<rect x="${x}" y="${y}" width="${gi*ppu}" height="18" class="wband"/><rect x="${x+gi*ppu}" y="${y}" width="${(S-gi)*ppu}" height="18" class="${cls}"/>`+T(x+(S/2+gi/2)*ppu,y+13,'symbol '+(k+1),'wtw','middle',10)}return s};
 let s=T(200,20,'Each symbol: 0.8 µs guard (pale) + 3.2 µs of data','wt','middle',12);
 const wx=x0+(S+gi)*ppu,ww=(S-gi)*ppu;s+=`<rect x="${wx}" y="40" width="${ww}" height="92" class="wzone"/>`+T(wx+ww/2,148,'receiver reads symbol 2 here','wtl1','middle',11);
 s+=row(52,0,'wf1','direct')+row(98,tau,'wf2','echo');
 if(!ok){const a=x0+(S+gi)*ppu,b=x0+(S+tau)*ppu;s+=`<rect x="${a}" y="94" width="${b-a}" height="26" class="wcone"/>`}
 s+=T(200,180,`echo delay ${fx1(tau,2)} µs = ${fx1(tau*300,0)} m of extra path`,'wt','middle',13)+T(200,204,ok?'Inside the guard: absorbed, no harm':'Longer than the guard: symbol 1 spills into symbol 2',ok?'wtl4':'wtb','middle',13);
 return{svg:s,cap:''}};
// m10 repeater isolation budget
LD.isolation=p=>{
 let s='';
 if(p<.7){const Y=v=>24+(40-v)/180*176,B=p>=.35;
  [40,0,-40,-80,-120].forEach(v=>s+=Ln(40,Y(v),390,Y(v),'wgr',.5)+T(36,Y(v)+4,v,'wt','end',10));s+=T(36,12,'dBm','wt','end',10);
  s+=Ln(50,Y(37),160,Y(37),'wl2',3)+T(52,Y(37)-6,'transmitter carrier, 37 dBm (5 W)','wtl2','start',11);
  s+=Ln(240,Y(-127),388,Y(-127),'wl1',3)+T(388,Y(-127)-6,'receive noise floor −127 dBm','wtl1','end',11);
  if(!B)s+=Ln(200,Y(37),200,Y(-127),'wl4',2,'5 4')+T(206,Y(-45),'164 dB apart','wtl4','start',13);
  else{s+=Ln(50,Y(-72),160,Y(-72),'wl3',3)+T(52,Y(-72)-6,'its noise on the receive channel, −72 dBm','wtl3','start',11);
   s+=Ln(150,Y(-137),250,Y(-137),'wbad',1.5,'4 3')+T(146,Y(-137)+4,'−137','wtb','end',10);
   s+=Ln(170,Y(-72),170,Y(-137),'wl4',2.5)+T(176,Y(-104),'need 65 dB','wtl4','start',12);
   s+=Ln(240,Y(-40),388,Y(-40),'wbad',1.5,'4 3')+T(388,Y(-40)-6,'receiver blocks above −40 dBm','wtb','end',11);
   s+=Ln(215,Y(37),215,Y(-40),'wl4',2.5)+T(221,Y(0),'need 77 dB','wtl4','start',12)}}
 else{const X=v=>150+v*2.1,R=[['Needed',65,77,'wzone'],['Cavity duplexer',70,90,'wf1'],['2 antennas, 2 m apart',0,28,'wf2']];
  s+=T(200,20,'Isolation in dB (146 MHz, 600 kHz split)','wt','middle',13);
  [0,20,40,60,80,100].forEach(v=>s+=Ln(X(v),36,X(v),186,'wgr',.5)+T(X(v),200,v,'wt','middle',10));
  R.forEach(([n,a,b,c],i)=>{const y=46+i*44;s+=T(144,y+16,n,'wt','end',11)+`<rect x="${X(a)}" y="${y}" width="${X(b)-X(a)}" height="22" rx="3" class="${c}"/>`+T(X(b)+4,y+16,a?a+' to '+b:'about '+b,'wt','start',11)});
  s+=Ln(X(28),166,X(65),166,'wbad',2,'5 4')+Ln(X(28),160,X(28),172,'wbad',2)+Ln(X(65),160,X(65),172,'wbad',2)+T((X(28)+X(65))/2,182,'about 50 dB short','wtb','middle',12)+T(200,226,'Fixes: cross-band, lower power, split sites','wtl4','middle',12)}
 return{svg:s,cap:''}};
// m12 throughput against hops on one channel
LD.hops=p=>{
 const n=Math.min(5,1+Math.floor(p*5.999)),R=[1,1/2,1/3,1/3,1/3],sp=68;let s='';
 for(let i=0;i<n;i++)s+=Ln(30+i*sp,44,30+(i+1)*sp,44,'wl1',2);
 for(let i=0;i<=n;i++)s+=drone(30+i*sp,44)+T(30+i*sp,64,i===0?'source':i===n?'sink':'relay '+i,'wt','middle',10);
 const f=(p*30)%1,k=Math.min(n-1,Math.floor(f*n)),q=along(30+k*sp,44,30+(k+1)*sp,44,(f*n)%1);s+=dot(q[0],q[1],'wf2',5);
 for(let j=1;j<=n;j++){const y=84+(j-1)*24,on=j===n;s+=T(84,y+13,j+(j>1?' hops':' hop'),'wt','end',11)+`<rect x="90" y="${y}" width="${(240*R[j-1]).toFixed(1)}" height="16" rx="3" class="${on?'wf1':'wdot'}"/>`+T(96+240*R[j-1],y+13,fx1(20*R[j-1],1)+' Mb/s',on?'wtl1':'wt','start',11)}
 s+=T(200,224,n<=3?'one shared channel: about 1/n of a single hop':'channel reused about every 3 hops: levels off near 1/3, before overhead','wt','middle',11);
 return{svg:s,cap:''}};
// m13 signal against interference with distance
LD.jam=p=>{
 const f=2440,L=d=>20*lg(d)+20*lg(f)+32.44,ps=27,pj=30,dj=5,pg=10,req=5,J=pj-L(dj),thr=J-pg+req,ant=p>=.7?10:0;
 const d=p<.4?Math.pow(10,lerp(lg(.3),lg(3),seg(p,0,.4))):p<.7?Math.pow(10,lerp(lg(3),lg(18),seg(p,.4,.7))):18;
 const bt=Math.pow(10,(ps-thr-20*lg(f)-32.44)/20),bt2=bt*Math.pow(10,ant/20),m=ps+ant-L(d)-thr;
 const fr=frame(400,240,{l:46,r:12,t:44,b:34},[0.3,30],[-110,-50],1,[0.3,1,3,10,30],[-90,-70,-50],'Drone distance from you (km, log)','dBm');let s=fr.s;
 const line=(o,c)=>{let pts=[];for(let j=0;j<=80;j++){const x=0.3*Math.pow(d/0.3,j/80);pts.push([fr.X(x),fr.Y(cl(ps+o-L(x),-110,-50))])}return Pl(pts,c,2.5)};
 s+=Ln(fr.X(.3),fr.Y(J),fr.X(30),fr.Y(J),'wl2',2)+T(fr.X(30)-2,fr.Y(J)-5,'interference at the drone','wtl2','end',10);
 s+=Ln(fr.X(.3),fr.Y(thr),fr.X(30),fr.Y(thr),'wbad',1.5,'5 4')+T(fr.X(.3)+4,fr.Y(thr)+13,'your signal must stay above this','wtb','start',10);
 s+=line(0,'wl1')+(ant?line(10,'wl4'):'');
 const b=ant?bt2:bt;if(p>=.4)s+=`<rect x="${fr.X(Math.min(b,30))}" y="${fr.Y(-110)-6}" width="${fr.X(30)-fr.X(Math.min(b,30))}" height="6" class="wcone"/>`+T(fr.X(Math.min(b,30)),fr.Y(-110)-10,'fails past '+fx1(b,1)+' km','wtb','end',10);
 s+=dot(fr.X(d),fr.Y(cl(ps+ant-L(d),-110,-50)),m>=0?'wf1':'wf2',5.5)+T(46,14,'ground 27 dBm · interferer 30 dBm at 5 km · gain 10 dB'+(ant?' · +10 dB antenna':''),'wt','start',10)+T(390,30,(m>=0?'holds, margin +':'fails, short ')+fx1(Math.abs(m),1)+' dB',m>=0?'wtl4':'wtb','end',12);
 return{svg:s,cap:''}};

const LESSONS=/*LESSONDATA*/[];window.LESSONS=LESSONS;window.LSV=sv;
function lsnC(L){
 if(L._c)return L._c;let t=0;const sc=L.scenes.map(s=>{const w=s.say.split(/\s+/).length,secs=Math.max(s.secs||0,w/2.5+1.5);const fn=LD[s.a]||(AN[s.a]?AN[s.a](null).draw:()=>({svg:''}));const o=Object.assign({},s,{fn,t0:t,secs});t+=secs;return o});
 return L._c={sc,dur:t};
}
function lsnFrame(L,t){const c=lsnC(L);let i=c.sc.findIndex(s=>t<s.t0+s.secs);if(i<0)i=c.sc.length-1;const s=c.sc[i],u=seg((t-s.t0)/s.secs,0,.9),p=s.from+(s.to-s.from)*Math.min(u,.999);let r;try{r=s.fn(p)}catch(e){r={svg:''}}return{i,svg:r.svg,h:r.h||240,say:s.say}}
window.LESSON_FRAME=(id,t)=>{const L=LESSONS.find(x=>x.id===id),f=lsnFrame(L,t);return Object.assign(f,{title:L.title,dur:lsnC(L).dur,n:L.scenes.length})};
const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function lessonPlayer(el){
 const L=LESSONS.find(x=>x.id===el.dataset.lesson);if(!L)return;const c=lsnC(L),D=c.dur,syn=window.speechSynthesis;
 el.innerHTML=`<div class="box abox vbox"><div class="sechead" style="margin-top:0"><h3 style="margin:0"><span class="atag vtag">Video lesson</span> ${L.title}</h3></div><p class="small vmeta">${L.scenes.length} scenes · ${mmss(D)} · plays offline · Day ${L.day}</p><div class="wsvg" data-svg></div><p class="acap vcap" aria-live="polite"><span class="vsc" data-sc></span><span data-cap></span></p><div class="actl"><button class="pri" data-play>Play</button><button data-restart>Restart</button><button data-voice aria-pressed="false">Voice off</button><input type="range" min="0" max="1000" value="0" data-scrub aria-label="Lesson position"><span class="vtime" data-time></span></div></div>`;
 let t=0,playing=false,last=0,raf=0,cur=-1,voice=false;const box=$('[data-svg]',el),cap=$('[data-cap]',el),scn=$('[data-sc]',el),sc=$('[data-scrub]',el),pb=$('[data-play]',el),tm=$('[data-time]',el),vb=$('[data-voice]',el);
 const speak=x=>{if(!syn)return;syn.cancel();const u=new SpeechSynthesisUtterance(typeof say==='function'?say(x):x);u.rate=1;syn.speak(u)};
 const render=()=>{const f=lsnFrame(L,t);box.innerHTML=sv(400,f.h,f.svg);if(f.i!==cur){cur=f.i;scn.textContent=(f.i+1)+'/'+L.scenes.length+' ';cap.textContent=f.say;if(playing&&voice)speak(f.say)}sc.value=Math.round(t/D*1000);tm.textContent=mmss(t)+' / '+mmss(D)};
 const talking=()=>voice&&syn&&(syn.speaking||syn.pending);
 const stop=()=>{playing=false;cancelAnimationFrame(raf);if(syn&&voice)syn.cancel();pb.textContent=t>=D?'Replay':'Play'};
 const tick=ts=>{if(!playing)return;if(last){const s=c.sc[Math.max(cur,0)],end=s.t0+s.secs;let nt=t+(ts-last)/1000;if(talking()&&nt>=end-.05)nt=Math.max(t,end-.05);t=Math.min(D,nt)}last=ts;render();if(t>=D)stop();else raf=requestAnimationFrame(tick)};
 const start=()=>{if(t>=D){t=0;cur=-1;render()}playing=true;last=0;pb.textContent='Pause';if(voice)speak(c.sc[Math.max(cur,0)].say);raf=requestAnimationFrame(tick)};
 pb.onclick=()=>playing?stop():start();
 $('[data-restart]',el).onclick=()=>{stop();t=0;cur=-1;render();start()};
 sc.oninput=()=>{stop();t=sc.value/1000*D;render()};
 if(!syn){vb.disabled=true;vb.textContent='No voice here'}
 vb.onclick=()=>{voice=!voice;vb.setAttribute('aria-pressed',voice);vb.textContent=voice?'Voice on':'Voice off';if(!voice){if(syn)syn.cancel()}else if(playing)speak(c.sc[Math.max(cur,0)].say)};
 if('IntersectionObserver'in window)new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting&&playing)stop()})).observe(el);
 render();
}

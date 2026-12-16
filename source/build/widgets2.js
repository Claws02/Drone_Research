
// ---------- round 3 widgets ----------
// 17 wavelength and antenna size
WG.wavelen=el=>panel(el,'wavelen','Wavelength and antenna size','Slide the frequency. Wavelength, and every antenna built from it, shrinks as frequency rises.',
 [{k:'f',l:'Frequency',min:50,max:6000,v:915,log:1,f:x=>x>=1000?fx1(x/1000,2)+' GHz':fx1(x,0)+' MHz'}],v=>{
 const lam=300/v.f,X0=20,len=360,scale=len/6; // 6 m across at most
 const show=Math.min(lam,6),cyc=Math.max(1,Math.round(6/lam));let s='',p=[];
 const span=Math.min(360,lam*scale*Math.min(cyc,8)),n=Math.min(cyc,8);
 for(let i=0;i<=200;i++){const x=i/200;p.push([X0+x*span,70-28*Math.sin(2*Math.PI*n*x)])}
 s+=Pl(p,'wl1',2)+Ln(X0,70,X0+span,70,'wgr');
 const lpx=cl(lam*scale,4,360);s+=Ln(X0,112,X0+lpx,112,'wl2',3)+T(X0+lpx/2,106,'one wavelength '+(lam>=1?fx1(lam,2)+' m':fx1(lam*100,1)+' cm'),'wt2','middle',11);
 const q=lam/4*0.95,qpx=cl(q*scale*8,2,360);
 s+=Ln(X0,150,X0+qpx,150,'wl3',6)+T(X0,140,'quarter-wave whip, drawn 8x larger: '+fx1(q*100,1)+' cm','wtl3','start',11);
 s+=Ln(X0,190,X0+cl(lam/2*0.95*scale*8,2,360),190,'wl4',6)+T(X0,180,'half-wave dipole, drawn 8x larger: '+fx1(lam/2*0.95*100,1)+' cm tip to tip','wtl4','start',11);
 s+=T(200,226,'Top wave drawn to scale across about 6 m.','wt','middle',11);
 return{svg:sv(400,232,s),out:Out([[lam>=1?fx1(lam,2)+' m':fx1(lam*100,1)+' cm','wavelength, 300 / f in MHz'],[fx1(q*100,1)+' cm','quarter-wave whip (about 95% of λ/4)'],[fx1(20*lg(v.f/915),1)+' dB','extra free-space loss vs 915 MHz, same distance and antenna gains']])}});
// 18 LoRa airtime and sensitivity
WG.lora=el=>panel(el,'lora','LoRa: range against airtime','Raise the spreading factor. Each step buys about 2.5 dB of sensitivity and costs about twice the airtime.',
 [{k:'sf',l:'Spreading factor',v:9,opts:[[7,'SF7'],[8,'SF8'],[9,'SF9'],[10,'SF10'],[11,'SF11'],[12,'SF12']]},{k:'bw',l:'Bandwidth',v:125,opts:[[125,'125 kHz'],[250,'250 kHz'],[500,'500 kHz']]},
  {k:'pl',l:'Payload',min:4,max:64,step:1,v:16,u:'bytes'},{k:'cr',l:'Coding rate',v:1,opts:[[1,'4/5'],[2,'4/6'],[3,'4/7'],[4,'4/8']]}],v=>{
 const SNR={7:-7.5,8:-10,9:-12.5,10:-15,11:-17.5,12:-20},sf=+v.sf,bw=+v.bw*1e3,cr=+v.cr;
 const air=(sf)=>{const ts=Math.pow(2,sf)/bw,de=ts>0.016?1:0,pre=(8+4.25)*ts,n=8+Math.max(Math.ceil((8*v.pl-4*sf+28+16)/(4*(sf-2*de)))*(cr+4),0);return(pre+n*ts)*1000};
 const rb=sf*bw/Math.pow(2,sf)*4/(4+cr),sens=sf2=>-174+10*lg(bw)+6+SNR[sf2];
 const fr=frame(400,200,{l:46,r:12,t:12,b:32},[7,12],[1,3000],0,[7,8,9,10,11,12],[],'Spreading factor','Airtime (ms, log)');
 const Y=ms=>fr.Y(0)+0, yl=ms=>12+(1-(lg(ms)-0)/(lg(3000)))*(200-12-32);let s=fr.s;
 [1,10,100,1000].forEach(m=>s+=Ln(46,yl(m),388,yl(m),'wgr')+T(42,yl(m)+4,m,'wt','end',11));
 const pts=[7,8,9,10,11,12].map(k=>[fr.X(k),yl(cl(air(k),1,3000))]);s+=Pl(pts,'wl1',2);
 pts.forEach((p,i)=>s+=`<circle cx="${p[0]}" cy="${p[1]}" r="${i+7===sf?7:4}" class="${i+7===sf?'wf2':'wf1'}"/>`+T(p[0]+(i===0?12:0),p[1]-10,fx1(sens(i+7),0),'wt2','middle',10));
 s+=T(220,24,'orange labels: sensitivity in dBm','wt2','middle',11);
 return{svg:sv(400,200,s),out:Out([[fx1(air(sf),air(sf)<10?1:0)+' ms','time on air for one packet'],[rb>=1000?fx1(rb/1000,2)+' kb/s':fx1(rb,0)+' b/s','raw bit rate'],[fx1(sens(sf),1)+' dBm','sensitivity (6 dB noise figure)']])+'<p class="small">Semtech airtime formula, explicit header, CRC on, 8-symbol preamble. A control link needs many packets a second, which is why long-range RC links use SF6 to SF8 equivalents and frequent hops, not SF12.</p>'}});
// 19 interference: how much can a link take
WG.jsr=el=>panel(el,'jsr','Interference against your link','Your drone hears its own ground station and an unwanted transmitter. The link holds while the wanted signal beats the interference by the required SNR.',
 [{k:'ps',l:'Your ground EIRP',min:10,max:40,v:27,u:'dBm'},{k:'ds',l:'Drone distance from you',min:0.1,max:20,step:0.1,v:3,u:'km',dp:1},{k:'pj',l:'Interferer EIRP',min:0,max:50,v:30,u:'dBm'},{k:'dj',l:'Interferer distance from drone',min:0.1,max:20,step:0.1,v:5,u:'km',dp:1},
  {k:'pg',l:'Processing gain (spreading or hopping)',min:0,max:30,v:10,u:'dB'},{k:'req',l:'SNR your modem needs',min:-10,max:25,v:5,u:'dB'}],v=>{
 const f=2440,L=d=>20*lg(d)+20*lg(f)+32.44,S_=v.ps-L(v.ds),J=v.pj-L(v.dj),sir=S_-J+v.pg,m=sir-v.req;
 const bt=Math.pow(10,(v.ps-v.pj+v.pg-v.req+20*lg(v.dj))/20); // distance where margin is 0
 const X=d=>20+lg(d/0.1)/lg(200)*360;let s=Ln(20,90,380,90,'wax',2);[0.1,0.3,1,3,10,20].forEach(d=>s+=Ln(X(d),86,X(d),94,'wax')+T(X(d),108,d,'wt','middle',11));
 s+=`<rect x="20" y="70" width="${cl(X(Math.min(bt,20))-20,0,360)}" height="12" class="wzone"/>`+T(22,64,'drone distances where the link holds','wt1','start',11);
 s+=`<circle cx="${X(v.ds)}" cy="90" r="7" class="${m>=0?'wf1':'wf2'}"/>`+T(X(v.ds),132,'your drone','wt','middle',11)+T(200,150,'2.4 GHz, free space for both paths; km, log scale','wt','middle',11);
 return{svg:sv(400,158,s),out:Out([[fx1(S_,1)+' dBm','your signal at the drone'],[fx1(J,1)+' dBm','interference at the drone'],[fx1(sir,1)+' dB','signal to interference, after processing gain'],[(m>=0?'+':'')+fx1(m,1)+' dB',m>=0?'margin: link holds':'short: link fails',m>=3?'mok':m>=0?'mlow':'mbad'],[bt>=1?fx1(bt,1)+' km':fx1(bt*1000,0)+' m','farthest drone distance that still holds']])+'<p class="small">Every 6 dB of extra margin doubles that distance in free space. Ground antenna gain toward your drone, and away from the interferer, is the cheapest margin you can buy.</p>'}});
// 20 range test fit
WG.rangefit=el=>panel(el,'rangefit','Range test: what your log says','Enter the RSSI you logged at each distance on a reduced-power walk-out. The tool fits a path-loss exponent and predicts full range.',
 [{k:'r1',l:'RSSI at 50 m',min:-110,max:-20,v:-48,u:'dBm'},{k:'r2',l:'RSSI at 100 m',min:-110,max:-20,v:-56,u:'dBm'},{k:'r3',l:'RSSI at 200 m',min:-110,max:-20,v:-65,u:'dBm'},{k:'r4',l:'RSSI at 400 m',min:-110,max:-20,v:-74,u:'dBm'},{k:'r5',l:'RSSI at 800 m',min:-110,max:-20,v:-84,u:'dBm'},
  {k:'sens',l:'Receiver sensitivity',min:-125,max:-80,v:-105,u:'dBm'},{k:'att',l:'Power reduction during the test',min:0,max:30,v:10,u:'dB'}],v=>{
 const D=[50,100,200,400,800],R=[v.r1,v.r2,v.r3,v.r4,v.r5],x=D.map(d=>10*lg(d/50));const mx=x.reduce((a,b)=>a+b)/5,my=R.reduce((a,b)=>a+b)/5;
 let sxy=0,sxx=0;x.forEach((xi,i)=>{sxy+=(xi-mx)*(R[i]-my);sxx+=(xi-mx)**2});const sl=sxy/sxx,n=-sl,b=my-sl*mx;
 const res=Math.sqrt(R.reduce((a,r,i)=>a+(r-(b+sl*x[i]))**2,0)/3);
 const at=(dB,mg)=>50*Math.pow(10,(b+dB-v.sens-mg)/(10*Math.max(n,0.5)));
 const fr=frame(400,210,{l:46,r:12,t:12,b:32},[50,20000],[-120,-30],1,[50,100,200,500,1000,2000,5000,10000,20000],[-120,-100,-80,-60,-40],'Distance (m, log)','RSSI (dBm)');let s=fr.s;
 s+=Ln(fr.X(50),fr.Y(v.sens),fr.X(20000),fr.Y(v.sens),'wbad',1.5,'5 4')+T(fr.X(20000)-2,fr.Y(v.sens)-4,'sensitivity','wtb','end',11);
 const L=d=>b+sl*10*lg(d/50);s+=Pl([[fr.X(50),fr.Y(cl(L(50),-120,-30))],[fr.X(20000),fr.Y(cl(L(20000),-120,-30))]],'wl1',1.5)+Pl([[fr.X(50),fr.Y(cl(L(50)+v.att,-120,-30))],[fr.X(20000),fr.Y(cl(L(20000)+v.att,-120,-30))]],'wl2',2);
 D.forEach((d,i)=>s+=`<circle cx="${fr.X(d)}" cy="${fr.Y(cl(R[i],-120,-30))}" r="5" class="wf1"/>`);
 const fk=m=>m>=1000?fx1(m/1000,1)+' km':fx1(m,0)+' m';
 return{svg:sv(400,210,s),out:Out([[fx1(n,2),'path-loss exponent n (2 is free space)',n<2.6?'mok':n<3.5?'mlow':'mbad'],[fx1(res,1)+' dB','scatter about the fit'],[fk(at(v.att,20)),'full-power range at 20 dB margin'],[fk(at(v.att,10)),'full-power range at 10 dB margin']])+'<p class="small">Teal line: test power. Orange: full power. Trust the prediction only out to a few times your farthest point, and only for the same heights and terrain.</p>'}});
// 21 Part 15 / Part 97 power check
WG.eirp=el=>panel(el,'eirp','Is this radio setup inside the power limit?','A rough check against the limits in this module. It is not a substitute for the device grant and the rule text.',
 [{k:'rule',l:'Rule',v:'p15',opts:[['p15','Part 15.247 (900 MHz, 2.4 or 5.8 GHz)'],['p97','Part 97.215 telecommand (ham)']]},
  {k:'p',l:'Conducted transmit power',min:0,max:37,step:0.5,v:27,u:'dBm',dp:1},{k:'loss',l:'Cable and connector loss',min:0,max:6,step:0.5,v:1,u:'dB',dp:1},{k:'g',l:'Antenna gain',min:0,max:18,step:0.5,v:5,u:'dBi',dp:1}],v=>{
 const e=v.p-v.loss+v.g,mw=d=>{const x=Math.pow(10,d/10);return x>=1000?fx1(x/1000,2)+' W':fx1(x,0)+' mW'};let ok,why;
 if(v.rule==='p15'){const lim=30-Math.max(0,v.g-6);ok=v.p<=lim+1e-9;why=ok?'Conducted power is within '+fx1(lim,1)+' dBm, the limit for this antenna gain.':'Over: with '+fx1(v.g,1)+' dBi the conducted limit is '+fx1(lim,1)+' dBm. Also, a Part 15 device must use only antennas it was certified with.'}
 else{ok=v.p<=30+1e-9;why=ok?'At or under 1 W transmitter power for telecommand.':'Over: 97.215 caps telecommand transmitter power at 1 W (30 dBm).'}
 const X=d=>20+d/50*360;let s=Ln(20,70,380,70,'wax',2);[0,10,20,30,36,40,50].forEach(d=>s+=Ln(X(d),65,X(d),75,'wax')+T(X(d),92,d,'wt','middle',11));
 s+=`<rect x="${X(0)}" y="40" width="${X(v.p)-X(0)}" height="10" class="wf1"/>`+T(X(0),34,'conducted '+fx1(v.p,1)+' dBm','wt1','start',11)+`<rect x="${X(0)}" y="100" width="${cl(X(e)-X(0),0,360)}" height="10" class="wf2"/>`+T(X(0),126,'EIRP '+fx1(e,1)+' dBm','wt2','start',11);
 if(v.rule==='p15')s+=Ln(X(36),30,X(36),112,'wbad',1.5,'4 3')+T(X(36)+3,140,'36 dBm EIRP','wtb','middle',11);
 return{svg:sv(400,146,s),out:Out([[fx1(e,1)+' dBm','EIRP ('+mw(e)+')'],[ok?'Inside':'Over',ok?'the limit for this setup':'the limit for this setup',ok?'mok':'mbad']])+`<p class="small">${why}</p>`}});
// 24 pigtail and connector loss between a video transmitter and its antenna
WG.feedline=el=>panel(el,'feedline','How much power do the pigtails cost?','Set your band, power, pigtail length and connectors. Loss grows with length and with the square root of frequency.',
 [{k:'f',l:'Band',v:5800,opts:[[3300,'3.3 GHz'],[5800,'5.8 GHz']]},{k:'mw',l:'Transmitter setting',v:400,opts:[[25,'25 mW'],[200,'200 mW'],[400,'400 mW']]},
  {k:'len',l:'Total coax length',min:0,max:400,step:10,v:150,u:'mm'},{k:'a3',l:'Cable loss at 3 GHz',min:0.5,max:4,step:0.1,v:1.9,u:'dB/m',dp:1},
  {k:'n',l:'Mated connector pairs',min:0,max:5,step:1,v:3,u:''},{k:'pc',l:'Loss per mated pair',min:0.05,max:0.5,step:0.05,v:0.15,u:'dB',dp:2},
  {k:'g',l:'Antenna gain',min:0,max:5,step:0.1,v:2.2,u:'dBic',dp:1}],v=>{
 const f=+v.f,mw=+v.mw,perm=v.a3*Math.sqrt(f/3000),cab=perm*v.len/1000,con=v.n*v.pc,tot=cab+con,p=10*lg(mw),pa=p-tot,e=pa+v.g;
 const mwa=Math.pow(10,pa/10),keep=Math.pow(10,-tot/20)*100,X=m=>40+m/400*290;
 let s=T(40,22,'Power out of the transmitter','wt','start',11)+`<rect x="40" y="28" width="${X(mw)-40}" height="14" class="wf1"/>`+T(X(mw)+4,40,fx1(mw,0)+' mW','wt1','start',11);
 s+=T(40,68,'Power that reaches the antenna','wt','start',11)+`<rect x="40" y="74" width="${cl(X(mwa)-40,0,290)}" height="14" class="wf2"/>`+T(X(mwa)+4,86,fx1(mwa,0)+' mW','wt2','start',11);
 s+=`<rect x="${X(mwa)}" y="28" width="${cl(X(mw)-X(mwa),0,290)}" height="14" fill="none" class="wbad" stroke-dasharray="3 2"/>`;
 s+=T(40,114,'lost as heat: '+fx1(cab,2)+' dB in the coax, '+fx1(con,2)+' dB in the connectors','wt','start',11);
 return{svg:sv(400,124,s),out:Out([[fx1(tot,2)+' dB','total feed loss'],[fx1(e,1)+' dBm','EIRP with this antenna'],[fx1(keep,0)+'%','of the free-space range you would get with no loss',keep<85?'mbad':'mok']])+`<p class="small">Cable loss here is ${fx1(perm,2)} dB/m, scaled from the 3 GHz figure by √(f/3 GHz). The 1.9 dB/m default is a published typical figure for RG-316 at 3 GHz; your pigtails may differ. Per-pair loss is an assumption: set it from your connector's datasheet.</p>`}});

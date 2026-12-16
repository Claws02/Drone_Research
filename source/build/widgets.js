// ---------- interactive visuals ----------
const WG={};
const lg=Math.log10,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),fx1=(x,n=1)=>isFinite(x)?(+x).toFixed(n):'–';
const NS='http://www.w3.org/2000/svg';
S.w=S.w||{};
// control panel: defs [{k,l,min,max,step,v,u,log,opts}] ; returns getter
function panel(el,name,title,intro,defs,draw,h=240){
 const st=S.w[name]=S.w[name]||{};
 const ctrl=defs.map(d=>{const v=st[d.k]??d.v;
  if(d.opts)return`<label class="wl">${d.l}<select data-k="${d.k}">${d.opts.map(o=>`<option value="${o[0]}" ${String(o[0])===String(v)?'selected':''}>${o[1]}</option>`).join('')}</select></label>`;
  const pos=d.log?(lg(v)-lg(d.min))/(lg(d.max)-lg(d.min))*1000:v;
  return`<label class="wl"><span>${d.l} <b data-o="${d.k}"></b></span><input type="range" data-k="${d.k}" min="${d.log?0:d.min}" max="${d.log?1000:d.max}" step="${d.log?1:d.step||1}" value="${pos}" aria-label="${d.l}"></label>`}).join('');
 el.innerHTML=`<div class="box wbox"><div class="sechead" style="margin-top:0"><h3 style="margin:0">${title}</h3><button data-wreset>Reset</button></div>${intro?`<p class="small">${intro}</p>`:''}<div class="wsvg" data-svg></div><div class="wout" data-out aria-live="polite"></div><div class="wctl">${ctrl}</div></div>`;
 const val=()=>{const o={};defs.forEach(d=>{const i=$(`[data-k="${d.k}"]`,el);let x=d.opts?i.value:+i.value;if(d.log)x=Math.pow(10,lg(d.min)+x/1000*(lg(d.max)-lg(d.min)));if(!d.opts&&!isNaN(+d.v)&&typeof d.v==='number'&&d.opts===undefined)x=+x;o[d.k]=d.opts&&typeof d.opts[0][0]==='number'?+x:x;const b=$(`[data-o="${d.k}"]`,el);if(b)b.textContent=(d.f?d.f(o[d.k]):fx1(o[d.k],d.dp??(d.step<1?1:0)))+(d.u?' '+d.u:'')});return o};
 const run=()=>{const v=val();Object.assign(st,v);save();const r=draw(v);$('[data-svg]',el).innerHTML=r.svg;$('[data-out]',el).innerHTML=r.out||''};
 $$('input,select',el).forEach(i=>i.oninput=run);
 $('[data-wreset]',el).onclick=()=>{defs.forEach(d=>{const i=$(`[data-k="${d.k}"]`,el);i.value=d.opts?d.v:d.log?(lg(d.v)-lg(d.min))/(lg(d.max)-lg(d.min))*1000:d.v});run()};
 run();
}
const sv=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" class="wfig" role="img">${b}</svg>`;
const T=(x,y,s,c='wt',a='middle',sz=12)=>`<text x="${x}" y="${y}" class="${c}" text-anchor="${a}" font-size="${sz}">${s}</text>`;
const Ln=(x1,y1,x2,y2,c='wax',w=1,d='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}" stroke-width="${w}" ${d?`stroke-dasharray="${d}"`:''}/>`;
const Pl=(pts,c='wa',w=2,fill='none')=>`<polyline points="${pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" class="${c}" stroke-width="${w}" fill="${fill}"/>`;
const Out=a=>a.map(([v,l,c])=>`<div class="${c||''}"><b>${v}</b><span>${l}</span></div>`).join('');
// generic x/y plot frame
function frame(W,H,m,xr,yr,xlog,xt,yt,xl,yl){
 const X=v=>m.l+(xlog?(lg(v)-lg(xr[0]))/(lg(xr[1])-lg(xr[0])):(v-xr[0])/(xr[1]-xr[0]))*(W-m.l-m.r),Y=v=>m.t+(1-(v-yr[0])/(yr[1]-yr[0]))*(H-m.t-m.b);
 let s='';xt.forEach(v=>{s+=Ln(X(v),m.t,X(v),H-m.b,'wgr')+T(X(v),H-m.b+14,typeof v==='number'&&xlog&&v>=1000?(v/1000)+'k':v,'wt','middle',11)});
 yt.forEach(v=>{s+=Ln(m.l,Y(v),W-m.r,Y(v),'wgr')+T(m.l-4,Y(v)+4,v,'wt','end',11)});
 s+=T((m.l+W-m.r)/2,H-2,xl,'wt','middle',11)+`<text x="10" y="${(m.t+H-m.b)/2}" class="wt" font-size="11" text-anchor="middle" transform="rotate(-90 10 ${(m.t+H-m.b)/2})">${yl}</text>`;
 return{X,Y,s};
}
// 1 dB converter
WG.dbconv=el=>panel(el,'dbconv','Decibel and watt converter','Drag the power. Each step right of 3 dB doubles it; each 10 dB multiplies it by ten.',
 [{k:'p',l:'Power',min:-120,max:50,step:1,v:20,u:'dBm'},{k:'g',l:'Add gain or loss',min:-30,max:30,step:1,v:3,u:'dB'}],v=>{
 const w=d=>{const mw=Math.pow(10,d/10);return mw>=1000?fx1(mw/1000,mw>=1e4?0:2)+' W':mw>=1?fx1(mw,mw>=10?0:2)+' mW':mw>=1e-3?fx1(mw*1000,1)+' µW':mw>=1e-6?fx1(mw*1e6,1)+' nW':mw>=1e-9?fx1(mw*1e9,1)+' pW':fx1(mw*1e12,2)+' fW'};
 const a=v.p,b=v.p+v.g,X=d=>20+(d+120)/170*360;
 let s=Ln(20,60,380,60,'wax',2);[-120,-90,-60,-30,0,30,50].forEach(d=>s+=Ln(X(d),55,X(d),65,'wax')+T(X(d),80,d,'wt','middle',11));
 s+=`<circle cx="${X(a)}" cy="60" r="7" class="wf1"/><circle cx="${X(b)}" cy="60" r="7" class="wf2"/>`+T(X(a),40,w(a),'wt1')+T(X(b),106,w(b),'wt2');
 s+=T(200,130,'Receivers work near the left end, transmitters near the right: a 10^15 power range.','wt','middle',11);
 return{svg:sv(400,140,s),out:Out([[fx1(a,0)+' dBm','= '+w(a)],[fx1(b,0)+' dBm','after '+(v.g>=0?'+':'')+v.g+' dB = '+w(b)],['×'+fx1(Math.pow(10,v.g/10),v.g<0?3:1),'power ratio']])}});
// 2 FSPL vs distance
WG.fspl=el=>panel(el,'fspl','Path loss against distance','Free-space path loss for four drone bands. Slide the distance and watch every doubling add 6 dB.',
 [{k:'d',l:'Distance',min:0.1,max:50,v:2,u:'km',log:1,dp:2}],v=>{
 const F=[[146,'146 MHz','wl1'],[915,'915 MHz','wl2'],[2440,'2.4 GHz','wl3'],[5800,'5.8 GHz','wl4']],L=(d,f)=>20*lg(d)+20*lg(f)+32.44;
 const fr=frame(400,230,{l:40,r:60,t:10,b:30},[0.1,50],[60,150],1,[0.1,1,10,50],[60,80,100,120,140],'Distance (km), log scale','Path loss (dB)');let s=fr.s;
 F.forEach(([f,n,c])=>{const p=[];for(let i=0;i<=40;i++){const d=Math.pow(10,-1+i/40*lg(500));p.push([fr.X(d),fr.Y(L(d,f))])}s+=Pl(p,c,2)+T(fr.X(50)+4,fr.Y(L(50,f))+4,n,c.replace('wl','wtl'),'start',11)});
 s+=Ln(fr.X(v.d),10,fr.X(v.d),200,'wmk',1.5,'4 3');
 return{svg:sv(400,230,s),out:Out(F.map(([f,n])=>[fx1(L(v.d,f))+' dB',n+' at '+fx1(v.d,2)+' km']))}});
// 3 horizon
WG.horizon=el=>panel(el,'horizon','Radio horizon','Raise the drone and the ground radio. Height wins, but by the square root.',
 [{k:'h1',l:'Drone height',min:1,max:1000,v:120,u:'m',log:1},{k:'h2',l:'Ground antenna height',min:1,max:100,v:2,u:'m',log:1}],v=>{
 const d1=4.12*Math.sqrt(v.h1),d2=4.12*Math.sqrt(v.h2),d=d1+d2;
 let s=`<path d="M10,180 Q200,110 390,180" class="wearth"/>`;const yd=150-60*lg(v.h1)/3,yg=172-26*lg(v.h2)/2;
 s+=Ln(60,yd,60,170,'wgr',1,'3 3')+`<rect x="52" y="${yd-6}" width="16" height="8" rx="2" class="wf1"/>`+Ln(340,yg,340,172,'wgr',1,'3 3')+`<circle cx="340" cy="${yg}" r="5" class="wf2"/>`;
 s+=Ln(60,yd,200,124,'wa',2)+Ln(200,124,340,yg,'wa',2,'5 4')+T(130,yd-10,fx1(d1)+' km','wt1')+T(270,yg-14,fx1(d2)+' km','wt2');
 return{svg:sv(400,200,s),out:Out([[fx1(d)+' km','total radio horizon'],[fx1(d1)+' km','from the drone alone'],[fx1(d/4.12*3.57)+' km','optical horizon, for comparison']])+'<p class="small">Uses the 4/3 effective earth radius (normal refraction). Terrain usually ends the path first.</p>'}});
// 4 Fresnel + knife edge
WG.fresnel=el=>panel(el,'fresnel','Fresnel zone and an obstacle','Move the hill under the path. Loss starts before the hill touches the straight line.',
 [{k:'D',l:'Path length',min:0.2,max:20,v:3,u:'km',log:1,dp:1},{k:'f',l:'Frequency',v:2440,opts:[[146,'146 MHz'],[433,'433 MHz'],[915,'915 MHz'],[2440,'2.4 GHz'],[5800,'5.8 GHz']]},
  {k:'h1',l:'Ground antenna',min:1,max:30,v:2,u:'m'},{k:'h2',l:'Drone height',min:10,max:400,v:60,u:'m'},{k:'x',l:'Hill position',min:5,max:95,v:50,u:'% of path'},{k:'ho',l:'Hill height',min:0,max:150,v:20,u:'m'}],v=>{
 const f=+v.f,x=v.x/100,d1=v.D*x,d2=v.D*(1-x),hl=v.h1+(v.h2-v.h1)*x,c=hl-v.ho,r1=17.32*Math.sqrt(d1*d2/(f/1000*v.D)),vv=-Math.SQRT2*c/r1,J=vv>-0.78?6.9+20*lg(Math.sqrt((vv-0.1)**2+1)+vv-0.1):0;
 const top=Math.max(v.h2,v.ho,hl+r1)*1.15,Y=h=>190-h/top*170,X=t=>20+t*360;
 let s='',up=[],dn=[];for(let i=0;i<=40;i++){const t=i/40,r=17.32*Math.sqrt(v.D*t*v.D*(1-t)/(f/1000*v.D)),h=v.h1+(v.h2-v.h1)*t;up.push([X(t),Y(h+r)]);dn.push([X(t),Y(h-r)])}
 s+=`<polygon points="${up.concat(dn.reverse()).map(p=>p.join(',')).join(' ')}" class="wzone"/>`+Ln(20,190,380,190,'wax',1.5)+Ln(X(0),Y(v.h1),X(1),Y(v.h2),'wa',2);
 s+=`<polygon points="${X(x)-40},190 ${X(x)},${Y(v.ho)} ${X(x)+40},190" class="whill"/>`+`<circle cx="${X(0)}" cy="${Y(v.h1)}" r="4" class="wf2"/><rect x="${X(1)-8}" y="${Y(v.h2)-4}" width="16" height="8" rx="2" class="wf1"/>`;
 const pct=c/r1*100,cls=pct>=60?'mok':pct>=0?'mlow':'mbad';
 return{svg:sv(400,200,s),out:Out([[fx1(r1)+' m','Fresnel radius at the hill'],[fx1(pct,0)+'%','clearance (keep 60% or more)',cls],[J>0.05?fx1(J)+' dB':'≈0 dB','extra diffraction loss',cls]])+'<p class="small">Vertical scale exaggerated. Loss from the single knife-edge model (ITU-R P.526), a good first estimate for one sharp obstacle.</p>'}});
// 5 two-ray ground reflection
WG.tworay=el=>panel(el,'tworay','Ground reflection (two-ray)','The direct wave and the ground bounce add and cancel. Watch where the deep nulls land as you change heights.',
 [{k:'ht',l:'Drone height',min:5,max:150,v:30,u:'m'},{k:'hr',l:'Ground antenna height',min:0.5,max:10,v:1.5,u:'m',step:0.5},{k:'f',l:'Frequency',v:915,opts:[[146,'146 MHz'],[915,'915 MHz'],[2440,'2.4 GHz'],[5800,'5.8 GHz']]}],v=>{
 const f=+v.f,lam=300/f,fr=frame(400,230,{l:40,r:10,t:10,b:30},[0.05,10],[60,160],1,[0.05,0.1,1,10],[60,80,100,120,140,160],'Distance (km), log scale','Path loss (dB)');let s=fr.s,a=[],b=[];
 for(let i=0;i<=300;i++){const d=Math.pow(10,lg(0.05)+i/300*(lg(10)-lg(0.05))),m=d*1000,fs=20*lg(d)+20*lg(f)+32.44,ph=4*Math.PI*v.ht*v.hr/(lam*m),g=Math.abs(2*Math.sin(ph/2)),tr=fs-20*lg(Math.max(g,1e-3));a.push([fr.X(d),fr.Y(fs)]);b.push([fr.X(d),fr.Y(cl(tr,60,160))])}
 const dc=4*v.ht*v.hr/lam/1000;s+=Pl(b,'wl2',1.5)+Pl(a,'wl1',2,'none')+(dc<10&&dc>0.05?Ln(fr.X(dc),10,fr.X(dc),200,'wmk',1.5,'4 3')+T(fr.X(dc)+4,24,'breakpoint','wt','start',11):'');
 return{svg:sv(400,230,s),out:Out([[fx1(dc,2)+' km','breakpoint distance 4·ht·hr/λ'],['up to +6 dB','gain where the waves add'],['20 to 40 dB','typical depth of a null'],['40 dB/decade','loss slope beyond breakpoint']])+'<p class="small">Blue: free space. Second line: with a perfect ground reflection. Real ground is rougher, so nulls are shallower, but they move as the drone moves, which is why diversity antennas help.</p>'}});
// 6 antenna pattern + bank
WG.pattern=el=>panel(el,'pattern','Antenna pattern and drone attitude','Pick an antenna, then bank the drone. The dot shows where the ground station sits in the pattern.',
 [{k:'t',l:'Antenna',v:'dipole',opts:[['dipole','Vertical dipole (2.15 dBi)'],['mono','Quarter-wave on small ground plane (≈2 dBi)'],['patch','Patch, pointing down (≈7 dBi)'],['yagi','5-element Yagi, level (≈9 dBi)']]},
  {k:'bank',l:'Drone bank / pitch',min:-60,max:60,v:0,u:'°'},{k:'h',l:'Drone height',min:10,max:400,v:120,u:'m'},{k:'d',l:'Ground distance',min:0.05,max:10,v:1,u:'km',log:1,dp:2}],v=>{
 const pat={dipole:a=>{const th=Math.PI/2-a,sn=Math.abs(Math.sin(th));return sn<1e-3?0:Math.abs(Math.cos(Math.PI/2*Math.cos(th))/sn)},
  mono:a=>{const th=Math.PI/2-a,sn=Math.abs(Math.sin(th));const b=sn<1e-3?0:Math.abs(Math.cos(Math.PI/2*Math.cos(th))/sn);return a<-0.15?b*0.85:b},
  patch:a=>{const off=a+Math.PI/2,c=Math.cos(off);return c>0?Math.pow(c,1.4):0.12*Math.abs(c)},
  yagi:a=>{const c=Math.cos(a);return c>0?Math.pow(Math.abs(Math.cos(a/2)),14)*(1)+0.02:0.13*Math.abs(Math.sin(3*a))}}[v.t];
 const cx=200,cy=105,R=85;let s=`<circle cx="${cx}" cy="${cy}" r="${R}" class="wgrid"/><circle cx="${cx}" cy="${cy}" r="${R/2}" class="wgrid"/>`+Ln(cx-R,cy,cx+R,cy,'wgr')+Ln(cx,cy-R,cx,cy+R,'wgr');
 const tilt=v.bank*Math.PI/180,pts=[];let mx=0;for(let i=0;i<=360;i+=2){mx=Math.max(mx,pat(i*Math.PI/180))}
 for(let i=0;i<=360;i+=2){const a=i*Math.PI/180,r=R*pat(a)/mx,aa=a+tilt;pts.push([cx+r*Math.cos(aa),cy-r*Math.sin(aa)])}
 s+=Pl(pts,'wa',2,'var(--accbg)');
 const el_=-Math.atan2(v.h,v.d*1000),rel=pat(el_-tilt)/mx,dB=rel>1e-4?20*lg(rel):-40;
 s+=Ln(cx,cy,cx+R*1.05*Math.cos(el_),cy-R*1.05*Math.sin(el_),'wmk',1.5,'4 3')+`<circle cx="${cx+R*rel*Math.cos(el_)}" cy="${cy-R*rel*Math.sin(el_)}" r="6" class="wf2"/>`+T(cx+R*1.05*Math.cos(el_),cy-R*1.05*Math.sin(el_)+16,'to ground station','wt2','middle',11);
 s+=T(cx,14,'side view, horizon is the horizontal axis','wt','middle',11);
 return{svg:sv(400,210,s),out:Out([[fx1(el_*180/Math.PI,1)+'°','look-down angle to ground station'],[fx1(dB,1)+' dB','gain change vs the antenna\'s peak',dB>-3?'mok':dB>-10?'mlow':'mbad']])+'<p class="small">Patterns are idealized shapes to build intuition. Real airframes add carbon, battery and wiring that bend them: measure.</p>'}});
// 7 polarization
WG.polar=el=>panel(el,'polar','Polarization mismatch','Rotate one antenna. Crossed linear antennas can lose 20 dB or more; circular antennas do not care about roll.',
 [{k:'a',l:'Angle between antennas',min:0,max:90,v:30,u:'°'},{k:'m',l:'Antenna pair',v:'ll',opts:[['ll','Linear to linear'],['lc','Linear to circular'],['cc','RHCP to RHCP'],['cx','RHCP to LHCP']]}],v=>{
 const r=v.a*Math.PI/180,L={ll:Math.min(30,-20*lg(Math.max(Math.cos(r),1e-3))),lc:3,cc:0,cx:20}[v.m];
 let s='';const ar=(x,y,ang,c)=>Ln(x-38*Math.sin(ang),y-38*Math.cos(ang),x+38*Math.sin(ang),y+38*Math.cos(ang),c,4);
 const circ=(x,y,c,dir)=>`<circle cx="${x}" cy="${y}" r="34" fill="none" class="${c}" stroke-width="3"/>`+T(x,y+5,dir,'wt','middle',12);
 s+=v.m==='cc'||v.m==='cx'?circ(110,70,'wl1','RHCP'):ar(110,70,0,'wl1');s+=v.m==='ll'?ar(290,70,r,'wl2'):v.m==='lc'?circ(290,70,'wl2','CP'):circ(290,70,'wl2',v.m==='cc'?'RHCP':'LHCP');
 s+=T(110,128,'transmit','wt')+T(290,128,'receive','wt');
 return{svg:sv(400,140,s),out:Out([[fx1(L,1)+' dB','polarization loss',L<1?'mok':L<6?'mlow':'mbad'],[fx1(100*Math.pow(10,-L/10),0)+'%','of the power gets through']])+'<p class="small">Cross-polarized loss is "in theory infinite"; in practice reflections and imperfect antennas leave 20 to 30 dB. Circular-to-opposite-circular is typically about 20 dB (Typical).</p>'}});
// 8 SWR
WG.swr=el=>panel(el,'swr','SWR, reflected power and cable loss','A bad antenna match reflects power. Cable loss then hides the problem from an SWR meter at the radio.',
 [{k:'s',l:'SWR at the antenna',min:1,max:10,v:2,step:0.1,f:x=>x.toFixed(1)+':1'},{k:'L',l:'Cable loss (one way)',min:0,max:6,v:1,step:0.5,u:'dB'}],v=>{
 const g=(v.s-1)/(v.s+1),rp=g*g,ml=-10*lg(1-rp),rl=g>0?-20*lg(g):Infinity,gi=g*Math.pow(10,-2*v.L/20),si=(1+gi)/(1-gi);
 const bw=v=>v*300;let s=`<rect x="50" y="30" width="${bw(1)}" height="22" class="wf1" opacity=".85"/>`+T(46,46,'forward','wt','end',11)+`<rect x="50" y="62" width="${bw(rp)}" height="22" class="wf2" opacity=".9"/>`+T(46,78,'reflected','wt','end',11)+T(55+bw(rp),78,fx1(rp*100,1)+'%','wt','start',11);
 return{svg:sv(400,100,s),out:Out([[fx1(rp*100,1)+'%','power reflected'],[fx1(ml,2)+' dB','mismatch loss'],[isFinite(rl)?fx1(rl,1)+' dB':'∞','return loss'],[si.toFixed(2)+':1','SWR read at the radio end',v.s>2&&si<1.6?'mbad':'']])+'<p class="small">An SWR of 2:1 costs only about 0.5 dB, but a high SWR also stresses the transmitter output and detunes the pattern. Measure at the antenna end when you can.</p>'}});
// 9 noise floor and sensitivity
WG.noise=el=>panel(el,'noise','Noise floor and sensitivity','Bandwidth and noise figure set the floor; the modulation sets how far above it the signal must be.',
 [{k:'B',l:'Bandwidth',min:0.001,max:40,v:0.5,u:'MHz',log:1,dp:3},{k:'NF',l:'Noise figure',min:1,max:15,v:6,u:'dB'},{k:'snr',l:'Required SNR',min:-22,max:30,v:-5,u:'dB'}],v=>{
 const N=-174+10*lg(v.B*1e6)+v.NF,Sn=N+v.snr,Y=d=>20+(-40-d)/(-40+150)*-1*0+(d+40)/(-110)*-180;
 const y=d=>cl(20+(-40-d)*1.5,8,195);let s=Ln(60,y(-40),60,y(-150),'wax')+[-40,-60,-80,-100,-120,-140].map(d=>Ln(56,y(d),64,y(d),'wax')+T(52,y(d)+4,d,'wt','end',11)).join('');
 s+=`<rect x="80" y="${y(-174+10*lg(v.B*1e6))}" width="80" height="${Math.max(2,y(-150)-y(-174+10*lg(v.B*1e6)))}" class="wf3" opacity=".5"/>`+T(120,y(-150)+14>210?205:y(-150)+14,'kTB','wt','middle',11);
 s+=Ln(80,y(N),360,y(N),'wl2',2)+T(360,y(N)-4,'noise floor '+fx1(N)+' dBm','wtl2','end',11)+Ln(80,y(Sn),360,y(Sn),'wl1',2,'6 4')+T(360,y(Sn)-4,'sensitivity '+fx1(Sn)+' dBm','wtl1','end',11);
 return{svg:sv(400,200,s),out:Out([[fx1(N)+' dBm','noise floor'],[fx1(Sn)+' dBm','sensitivity'],[fx1(10*lg(v.B*1e6))+' dB','bandwidth term']])+'<p class="small">Try 0.5 MHz and −5 dB (a LoRa-class control link), then 20 MHz and +20 dB (a wideband HD video mode). The 50 dB gap is why video dies first.</p>'}});
// 10 harmonics and intermod
WG.spurs=el=>panel(el,'spurs','Harmonics and intermodulation','Put two of your drone\'s transmitters in. Every product that lands in a protected or busy band is flagged.',
 [{k:'f1',l:'Transmitter 1',min:50,max:6000,v:146.5,u:'MHz',log:1,dp:1},{k:'f2',l:'Transmitter 2',min:50,max:6000,v:440,u:'MHz',log:1,dp:1}],v=>{
 const B=[[108,137,'Aviation VHF'],[144,148,'2 m ham'],[150,174,'VHF land mobile'],[420,450,'70 cm ham'],[902,928,'900 ISM'],[1030,1030.1,'ATC interrogation'],[1089,1091,'ADS-B 1090'],[1164,1189,'GNSS L5'],[1215,1240,'GNSS L2'],[1559,1610,'GNSS L1'],[2400,2483.5,'2.4 GHz ISM'],[5030,5091,'UAS C2 band'],[5725,5850,'5.8 GHz']];
 const P=[];[[v.f1,'f1'],[v.f2,'f2']].forEach(([f,n])=>{for(let k=2;k<=10;k++)P.push([f*k,k+'×'+n])});P.push([2*v.f1-v.f2,'2f1−f2'],[2*v.f2-v.f1,'2f2−f1'],[v.f1+v.f2,'f1+f2'],[Math.abs(v.f1-v.f2),'|f1−f2|']);
 const hits=P.filter(p=>p[0]>0).map(p=>{const b=B.find(b=>p[0]>=b[0]-0.5&&p[0]<=b[1]+0.5);return[p,b]}).filter(x=>x[1]);
 const X=f=>20+(lg(cl(f,50,6000))-lg(50))/(lg(6000)-lg(50))*360;let s=Ln(20,100,380,100,'wax',1.5);
 B.forEach(b=>s+=`<rect x="${X(b[0])}" y="60" width="${Math.max(2,X(b[1])-X(b[0]))}" height="40" class="wband"/>`);
 [50,100,200,500,1000,2000,5000].forEach(f=>s+=T(X(f),116,f>=1000?f/1000+'G':f,'wt','middle',11));
 P.filter(p=>p[0]>=50&&p[0]<=6000).forEach(p=>{const hit=hits.find(h=>h[0]===p);s+=Ln(X(p[0]),hit?40:70,X(p[0]),100,hit?'wbad':'wgr',hit?2:1)});
 s+=Ln(X(v.f1),24,X(v.f1),100,'wl1',3)+Ln(X(v.f2),24,X(v.f2),100,'wl2',3)+T(X(v.f1),16,'f1','wt1','middle',11)+T(X(v.f2),16,'f2','wt2','middle',11)+T(200,136,'MHz, log scale. f1, f2: your transmitters. Red: lands in a band.','wt','middle',11);
 return{svg:sv(400,145,s),out:hits.length?'<ul class="small">'+hits.slice(0,10).map(([p,b])=>`<li><b>${p[1]}</b> = ${fx1(p[0],1)} MHz lands in ${b[2]}</li>`).join('')+'</ul>':'<p class="small">No listed band hit by harmonics up to the 10th or third-order products. Still check fifth-order products and your own receivers.</p>'}});
// 11 fade margin
WG.fade=el=>panel(el,'fade','Fade margin and reliability','Rayleigh fading (no direct path) is the worst case. Line of sight with a strong direct path fades far less.',
 [{k:'m',l:'Fade margin',min:0,max:40,v:15,u:'dB'}],v=>{
 const out=m=>1-Math.exp(-Math.pow(10,-m/10)),fr=frame(400,200,{l:46,r:10,t:10,b:30},[0,40],[-5,0],0,[0,10,20,30,40],[0,-1,-2,-3,-4,-5],'Fade margin (dB)','log10 of outage');let s=fr.s,p=[];
 for(let m=0;m<=40;m+=0.5)p.push([fr.X(m),fr.Y(cl(lg(out(m)),-5,0))]);s+=Pl(p,'wl1',2)+`<circle cx="${fr.X(v.m)}" cy="${fr.Y(cl(lg(out(v.m)),-5,0))}" r="6" class="wf2"/>`;
 const o=out(v.m);return{svg:sv(400,200,s),out:Out([[fx1(100*(1-o),o<1e-3?3:1)+'%','of the time above sensitivity'],[o>0.001?'1 in '+fx1(1/o,0):'1 in '+Math.round(1/o).toLocaleString(),'chance of a fade below it']])+'<p class="small">Each extra 10 dB of margin cuts Rayleigh outage time by ten.</p>'}});
// 12 QAM
WG.qam=el=>panel(el,'qam','Constellations and noise','More points carry more bits per symbol but need more signal-to-noise ratio. Lower the SNR and watch the clouds merge.',
 [{k:'M',l:'Modulation',v:16,opts:[[2,'BPSK, 1 bit'],[4,'QPSK, 2 bits'],[16,'16-QAM, 4 bits'],[64,'64-QAM, 6 bits']]},{k:'snr',l:'SNR',min:-5,max:35,v:18,u:'dB'}],v=>{
 const M=+v.M,sn=Math.pow(10,v.snr/10);let pts=[];
 if(M===2)pts=[[-1,0],[1,0]];else{const k=Math.sqrt(M),lv=[];for(let i=0;i<k;i++)lv.push(2*i-k+1);lv.forEach(a=>lv.forEach(b=>pts.push([a,b])));const e=pts.reduce((s,p)=>s+p[0]**2+p[1]**2,0)/pts.length;pts=pts.map(p=>[p[0]/Math.sqrt(e),p[1]/Math.sqrt(e)])}
 const sig=Math.sqrt(1/(2*sn)),g=()=>{let u=0,w=0;while(!u)u=Math.random();while(!w)w=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*w)};
 const c=200,R=70;let s=`<rect x="${c-95}" y="10" width="190" height="190" class="wgrid"/>`+Ln(c-95,105,c+95,105,'wgr')+Ln(c,10,c,200,'wgr');
 for(let n=0;n<500;n++){const p=pts[n%pts.length],x=p[0]+sig*g(),y=p[1]+sig*g();if(Math.abs(x)<1.35&&Math.abs(y)<1.35)s+=`<circle cx="${(c+x*R).toFixed(1)}" cy="${(105-y*R).toFixed(1)}" r="1.6" class="wdot"/>`}
 pts.forEach(p=>s+=`<circle cx="${c+p[0]*R}" cy="${105-p[1]*R}" r="2.8" class="wf3"/>`);
 const Q=x=>0.5*erfc(x/Math.SQRT2);function erfc(x){const t=1/(1+0.5*Math.abs(x)),r=t*Math.exp(-x*x-1.26551223+t*(1.00002368+t*(0.37409196+t*(0.09678418+t*(-0.18628806+t*(0.27886807+t*(-1.13520398+t*(1.48851587+t*(-0.82215223+t*0.17087277)))))))));return x>=0?r:2-r}
 const ser=M===2?Q(Math.sqrt(2*sn)):Math.min(1,4*(1-1/Math.sqrt(M))*Q(Math.sqrt(3*sn/(M-1))));
 const need={2:7,4:10,16:17,64:23}[M];
 return{svg:sv(400,210,s),out:Out([[ser<1e-6?'< 1e-6':ser.toExponential(1),'symbol error rate, before error correction',ser<1e-3?'mok':ser<0.05?'mlow':'mbad'],['≈'+need+' dB','SNR for about 1 error in 1000 symbols'],[Math.log2(M)+' bits','per symbol']])}});
// 13 Shannon
WG.shannon=el=>panel(el,'shannon','Shannon capacity','The hard ceiling for any link. Compare doubling bandwidth with doubling power.',
 [{k:'B',l:'Bandwidth',min:0.1,max:40,v:10,u:'MHz',log:1,dp:1},{k:'snr',l:'SNR',min:-10,max:40,v:15,u:'dB'}],v=>{
 const C=(b,s)=>b*Math.log2(1+Math.pow(10,s/10)),c=C(v.B,v.snr),fr=frame(400,200,{l:46,r:10,t:10,b:30},[-10,40],[0,14],0,[-10,0,10,20,30,40],[0,2,4,6,8,10,12,14],'SNR (dB)','bits/s per Hz');let s=fr.s,p=[];
 for(let x=-10;x<=40;x+=1)p.push([fr.X(x),fr.Y(Math.log2(1+Math.pow(10,x/10)))]);s+=Pl(p,'wl1',2)+`<circle cx="${fr.X(v.snr)}" cy="${fr.Y(Math.log2(1+Math.pow(10,v.snr/10)))}" r="6" class="wf2"/>`;
 return{svg:sv(400,200,s),out:Out([[fx1(c,1)+' Mb/s','capacity now'],[fx1(C(2*v.B,v.snr-3),1)+' Mb/s','double bandwidth (noise rises 3 dB)'],[fx1(C(v.B,v.snr+3),1)+' Mb/s','double power instead']])+'<p class="small">Real radios reach roughly half to three quarters of this limit after coding and overhead (Typical).</p>'}});
// 14 relay throughput
WG.relay=el=>panel(el,'relay','Relay hops, throughput and delay','Every hop that shares one channel takes turns. Separate radios per hop keep the rate.',
 [{k:'n',l:'Hops',min:1,max:6,v:3},{k:'R',l:'Link rate per hop',min:1,max:100,v:20,u:'Mb/s'},{k:'lat',l:'Delay per hop',min:1,max:50,v:5,u:'ms'},{k:'mode',l:'Radios',v:'shared',opts:[['shared','One radio and channel per node'],['dual','Separate radio per hop']]}],v=>{
 const thr=v.mode==='shared'?v.R/Math.min(v.n,3)*(v.n>3?3/v.n*1:1):v.R,tp=v.mode==='shared'?v.R/v.n:v.R,lat=v.n*v.lat;
 let s='';for(let i=0;i<=v.n;i++){const x=30+i*(340/v.n);s+=i===0?`<rect x="${x-10}" y="60" width="20" height="20" class="wf2"/>`:`<rect x="${x-10}" y="${i===v.n?60:40}" width="20" height="10" rx="2" class="wf1"/>`;if(i)s+=Ln(30+(i-1)*(340/v.n),i-1===0?70:45,x,i===v.n?65:45,'wa',2)}
 s+=`<rect x="30" y="110" width="${340*tp/v.R}" height="18" class="wf1" opacity=".85"/>`+T(34,124,'end-to-end '+fx1(tp,1)+' Mb/s','wtw','start',11)+`<rect x="30" y="134" width="340" height="18" class="wgrid"/>`+T(34,148,'single hop '+v.R+' Mb/s','wt','start',11);
 return{svg:sv(400,160,s),out:Out([[fx1(tp,1)+' Mb/s','end-to-end throughput (rough)'],[fx1(lat,0)+' ms','added one-way delay']])+'<p class="small">Shared-channel figure uses the simple 1/n rule; real MAC overhead and hidden nodes make it worse, and spatial reuse on long chains can make it slightly better.</p>'}});
// 15 antenna isolation
WG.isolation=el=>panel(el,'isolation','Antenna isolation on one airframe','How far apart two antennas must be, and in which direction, to stop the transmitter deafening the receiver.',
 [{k:'f',l:'Frequency',min:50,max:1000,v:146,u:'MHz',log:1},{k:'d',l:'Separation',min:0.1,max:20,v:1,u:'m',log:1,dp:2},{k:'o',l:'Arrangement',v:'v',opts:[['v','Vertical (one above the other)'],['h','Horizontal (side by side)']]},{k:'need',l:'Isolation needed',min:20,max:100,v:70,u:'dB'}],v=>{
 const lam=300/v.f,r=v.d/lam,I=v.o==='v'?28+40*lg(r):22+20*lg(r),dueN=v.o==='v'?lam*Math.pow(10,(v.need-28)/40):lam*Math.pow(10,(v.need-22)/20);
 let s='';if(v.o==='v'){s+=Ln(200,20,200,60,'wl1',3)+Ln(200,100,200,140,'wl2',3)+Ln(220,60,220,100,'wax',1)+T(226,84,fx1(v.d,2)+' m','wt','start',11)}else{s+=Ln(140,50,140,110,'wl1',3)+Ln(260,50,260,110,'wl2',3)+Ln(140,124,260,124,'wax',1)+T(200,138,fx1(v.d,2)+' m','wt')}
 return{svg:sv(400,150,s),out:Out([[fx1(I,0)+' dB','isolation from spacing',I>=v.need?'mok':'mbad'],[fx1(r,2)+' λ','separation in wavelengths'],[dueN>100?'> 100 m':fx1(dueN,1)+' m','spacing needed for '+v.need+' dB']])+'<p class="small">Empirical formulas, valid beyond about one wavelength (Typical). On a drone you rarely get more than 20 to 40 dB from spacing, so the rest must come from filters, a duplexer, or a different band.</p>'}});
// 16 repeater drone coverage
WG.coverage=el=>panel(el,'coverage','Repeater drone coverage','Raise the drone and widen the antenna null. Coverage grows, and so does the dead zone underneath.',
 [{k:'h',l:'Drone height',min:20,max:400,v:120,u:'m'},{k:'nul',l:'Null half-angle from straight down',min:0,max:45,v:15,u:'°'},{k:'R',l:'Range allowed by link budget',min:1,max:60,v:15,u:'km'}],v=>{
 const hz=4.12*(Math.sqrt(v.h)+Math.sqrt(1.5)),rr=Math.sqrt(Math.max(0,v.R**2-(v.h/1000)**2)),cov=Math.min(hz,rr),cone=(v.h-1.5)*Math.tan(v.nul*Math.PI/180);
 const X=k=>200+k/Math.max(cov,1)*170;let s=Ln(20,170,380,170,'wax',1.5)+`<rect x="192" y="30" width="16" height="8" rx="2" class="wf1"/>`;
 s+=`<polygon points="200,38 ${X(-cov)},170 ${X(cov)},170" class="wzone"/>`;const cw=cone/1000/Math.max(cov,1)*170;s+=`<polygon points="200,38 ${200-cw},170 ${200+cw},170" class="wcone"/>`;
 s+=T(200,188,'dead zone '+fx1(cone,0)+' m wide each side','wtb','middle',11)+T(X(cov)-4,160,fx1(cov,1)+' km','wt','end',11);
 return{svg:sv(400,195,s),out:Out([[fx1(cov,1)+' km','coverage radius'],[fx1(hz,1)+' km','radio horizon to a handheld'],[fx1(cone,0)+' m','radius of the cone of silence'],[fx1(Math.PI*cov*cov,0)+' km²','area served']])+'<p class="small">Horizontal scale compressed. Terrain, foliage and buildings cut real coverage; use a terrain tool for a real plan.</p>'}});

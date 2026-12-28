/* De tre monstren. */
/* ---------- monster ---------- */
const BROWN=[.135,.078,.050],BLOOD=[.20,.004,.005,.92];
function drawTall(m,t,s,near){const ph=m.ph*9,w=k=>Math.sin(ph+(k>0?0:Math.PI)),skin={m:6,c:BROWN,g:.5,us:1,vs:2},reach=near*(1-s),br=Math.sin(t*1.7)*.006;
const hy=lerp(.52+Math.abs(Math.cos(ph))*.012-reach*.13,.2,s),le=lerp(.07,.17,s)+reach*.13,sway=Math.sin(ph)*.012*(1-s),hip=[sway,hy,0],ch=[0,hy+.24,le*.55],nk=[0,hy+.41,le],hd=add(nk,[Math.sin(t*2.3)*.006,.085-s*.055-reach*.02,.03+s*.055+reach*.045]);
tube([[sway,hy-.03,0],hip,[0,hy+.12,le*.2],ch,[0,hy+.33,le*.8],nk,[0,hy+.44,le+.015]],[.04,.058,.043,.074+br,.082,.03,.024],{m:6,c:(u,v,p)=>{const f=-Math.sin(u*TAU),b=f>.25&&v>.45&&noise1(u*31)>.62-(v-.45)*.5;return b?BLOOD:BROWN},us:2,vs:2},{r2:[.035,.045,.033,.056+br,.044,.025,.022],seg:26,n:42,ref:[0,0,1],disp:(a,v)=>{const rib=smooth(.38,.5,v)*smooth(.82,.7,v);return 1+rib*.075*Math.sin(v*88)*(.35+.65*Math.abs(Math.cos(a)))-.1*Math.exp(-Math.pow((Math.sin(a)-1)*4,2))*rib}});
for(const k of[-1,1]){const a=w(k)*(1-s),hp=[k*.045+sway,hy,0],kn=[k*(.06+s*.05),lerp(.27,.09,s),.035+a*.075+s*.17+reach*.1],an=[k*(.06+s*.05),.035+Math.max(0,Math.cos(ph+(k>0?0:Math.PI)))*.05*(1-s),a*.13*(1-s)-.02-s*.03];
tube([hp,lerp3(hp,kn,.5),kn,lerp3(kn,an,.4),an],[.036,.033,.023,.025,.014],skin,{seg:12,n:20});tube([an,add(an,[k*.005,-.018,.05]),add(an,[k*.012,-.026,.105])],[.016,.02,.007],skin,{seg:8,n:7});
const sh=[k*.082,hy+.355,le*.88],b=-w(k)*.09*(1-s),el=lerp3([k*.135,hy+.13,le*.5+b*.5-.03],[k*.17,hy+.17,le+.1],reach),ha=lerp3([k*.125,Math.max(.03,hy-.13),le*.6+b+.05],[k*.19,hy+.22+Math.sin(t*5+k)*.012,le+.36],reach);
ball(sh,[.03,.032,.03],skin,12,8);tube([sh,lerp3(sh,el,.5),el,lerp3(el,ha,.4),ha],[.025,.022,.0165,.0175,.0105],skin,{seg:10,n:20});ball(ha,[.017,.02,.017],skin,10,7);
const fd=norm(sub(ha,el));for(let f=0;f<4;f++){const o=(f-1.5)*.012,l=.075+.02*(f===1||f===2),c=Math.sin(t*3+f+k)*.012;const p1=add(ha,add(mul(fd,.03),[o,0,0])),p2=add(p1,add(mul(fd,l*.6),[o*.8,-.008+c,.012])),p3=add(p2,add(mul(fd,l*.6),[o*.2,-.022+c,-.006]));tube([ha,p1,p2,p3],[.0075,.0065,.0055,.0008],{m:6,c:(u,v)=>v>.66?[.03,.02,.015,.75]:BROWN},{seg:6,n:11})}}
/* huvudet: inget ansikte, bara insjunkna gropar och rinnande blod */
const dr=az=>.35-1.25*Math.pow(noise1(az*17+3),2.2)-.15*noise1(az*41);
at(hd,Math.sin(t*.9)*.12,-.1-s*.6,Math.sin(t*1.3)*.09+(1-s)*.06,1,()=>ball([0,0,0],[.058,.092,.068],{m:6,us:2,vs:2,c:(u,v,p)=>{const x=p[0]/.058,y=p[1]/.092,z=p[2]/.068;if(z>-.15){const l=dr(x);if((y>l&&noise1(x*13+1)>.3&&y<.55+.22*noise1(x*9))||Math.hypot(x+.12,y-.34)<.27+.12*noise1(x*14+y*9))return BLOOD}return[BROWN[0]*1.12,BROWN[1]*1.12,BROWN[2]*1.15]}},52,46,k=>{let q=1;for(const e of[-1,1])q-=.17*Math.exp(-(Math.pow((k[0]-e*.42)/.24,2)+Math.pow((k[1]-.12)/.2,2)))*(k[2]>0);q-=.09*Math.exp(-(Math.pow(k[0]/.42,2)+Math.pow((k[1]+.42)/.1,2)))*(k[2]>0);q+=.05*Math.exp(-Math.pow((k[1]-.34)/.13,2))*(k[2]>.2);if(k[1]<-.2)q-=.1*Math.abs(k[0]);return q}))}
const lerp3=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
function drawPlant(m,t,s,near){const G=[.085,.235,.075],GD=[.055,.13,.05],st={m:7,c:G},op=lerp(.34+.13*Math.sin(t*2.1)+near*.16,.03,s),sw=Math.sin(t*1.1)*.04*(1-s);
/* rötter och lianer */
for(let i=0;i<11;i++){const a=i*TAU/11+.2,q=hash(i,4),x=Math.sin(a),z=Math.cos(a),l=.34+.2*q,wv=Math.sin(t*1.8+i*2)*.05*(1-s),lift=i%3===0?.16*(1-s):0;tube([[x*.03,.13,z*.03],[x*l*.35,.09,z*l*.35],[x*l*.7+z*wv,.028+lift*.5,z*l*.7-x*wv],[x*l+z*wv*2.4,.018+lift,z*l-x*wv*2.4],[x*l*1.16+z*wv*3,.03+lift*1.5,z*l*1.16-x*wv*3]],[.055,.04,.026,.015,.002],{m:7,c:i%2?GD:[.13,.085,.05],vs:3},{seg:9,n:20})}
ball([0,.09,0],[.17,.12,.17],{m:7,c:[.10,.075,.04],us:2},22,12,k=>1+.13*Math.sin(k[0]*9)*Math.sin(k[2]*8+1));
/* blad */
for(let i=0;i<7;i++){const a=i*TAU/7+.5,q=hash(i,9),L=.34+.1*q;at([0,.13,0],a,.5+.3*q+Math.sin(t*1.3+i)*.05,0,1,()=>grid(seg(10),seg(14),0,(u,v)=>{const x=(u-.5)*2,wd=.125*Math.pow(Math.sin(Math.PI*Math.pow(v,.7)),.8)+.006;return[x*wd,-.55*v*v*L-.05*(1-x*x)*wd*8*v+.012*Math.sin(v*22)*x*x,.05+v*L]},{m:7,c:(u,v)=>{const e=Math.abs(u-.5)*2;return e>.86||v>.95?[.22,.06,.05]:[G[0]*(1.1-e*.4),G[1]*(1.1-e*.4),G[2]]},vs:1.4},1))}
const hc=[sw,lerp(.60,.40,s),.02+s*.1];tube([[0,.1,0],[.05-sw,.24,-.1],[sw*.5,.4,-.15],[hc[0],hc[1]-.19,-.25],[hc[0],hc[1]-.05,-.3]],[.085,.062,.055,.065,.06],{m:7,c:G,vs:3,us:2},{seg:18,n:28,disp:(a,v)=>1+.07*Math.sin(v*40+a*2)});
for(let i=0;i<9;i++){const v=.12+i*.085,p=spl([[0,.1,0],[.05-sw,.24,-.1],[sw*.5,.4,-.15],[hc[0],hc[1]-.19,-.25]],v),a=i*2.4,x=Math.cos(a),z=Math.sin(a);tube([p,add(p,[x*.075,.01,z*.075]),add(p,[x*.105,.028,z*.105])],[.013,.009,.001],{m:9,c:[.30,.22,.10],g:.7},{seg:6,n:5})}
/* käftar */
const rx=.25,ry=.17,rz=.285,HI=[0,0,-rz*.82],jaw=(e,ang)=>at(add(hc,HI),0,ang,0,1,()=>{const f=(k,rim)=>(u,v)=>{const a=u*TAU,b=v*Math.PI/2,c=Math.cos(b);return[c*Math.sin(a)*rx*k,e*(Math.sin(b)*ry*k+rim),rz*.82+c*Math.cos(a)*rz*k]};
grid(seg(38),seg(14),1,f(1,0),{m:7,us:3,vs:1.2,c:(u,v)=>v<.14?[.34,.05,.06]:v<.3?[.2,.15,.06]:G},e<0);
grid(seg(30),seg(9),1,f(.93,0),{m:8,us:3,vs:1.5,g:.6,c:[.40,.028,.045]},e>0);
tube(Array.from({length:17},(_,i)=>{const a=i/16*TAU;return[Math.sin(a)*rx*.975,0,rz*.82+Math.cos(a)*rz*.975]}),.0165,{m:8,c:[.42,.05,.07],us:1,vs:8},{seg:8,n:48,ref:[0,1,0],cap:false});
const nt=17;for(let i=0;i<nt;i++){const a=(i/(nt-1)-.5)*4.3,x=Math.sin(a),z=Math.cos(a),l=(.075+.05*hash(i,e+5))*(i%2?1:.72),b=[x*rx*.97,0,rz*.82+z*rz*.97];tube([b,add(b,[x*.016,-e*l*.55,z*.016]),add(b,[-x*.012,-e*l,-z*.012])],[.0135,.009,.0006],{m:9,c:(u,v)=>v<.35?[.30,.16,.09]:[.62,.56,.38],g:.8},{seg:7,n:7});
if(e>0&&i%5===2&&s<.5){const q=.09+.05*Math.sin(t*1.3+i);tube([add(b,[0,-l*.8,0]),add(b,[0,-l*.8-q*.6,0]),add(b,[0,-l*.8-q,0])],[.003,.0016,.0045],{m:9,c:[.45,.5,.38],g:1},{seg:5,n:6})}}
if(e>0)for(const[x,y,z,r]of[[-.12,.77,.3,.026],[.12,.77,.3,.026],[-.055,.93,.24,.017],[.06,.92,.25,.015],[0,.99,.1,.012]]){const p=[x,y*ry,rz*.82+z*rz*.9+.02];ball(p,[r*1.35,r*1.2,r*1.3],{m:7,c:GD},12,8);if(s<.5){ball(add(p,[0,r*.25,r*.65]),[r,r,r*.9],{m:9,c:[.85,.55,.04],g:.95,e:.5},12,8);ball(add(p,[0,r*.3,r*1.42]),[r*.18,r*.62,r*.22],{m:9,c:[.01,.01,.01],g:1},7,6)}}});
jaw(1,op);jaw(-1,-op*.75);
if(s<.6)tube([add(hc,[0,-.05,-.15]),add(hc,[0,-.045,.05]),add(hc,[Math.sin(t*2)*.05,-.07,.2]),add(hc,[Math.sin(t*2)*.1,-.13+.03*Math.sin(t*3),.36]),add(hc,[Math.sin(t*2)*.12,-.11+.04*Math.sin(t*3),.44])],[.05,.05,.036,.018,.003],{m:8,c:[.5,.05,.09],vs:2,g:.65},{seg:12,n:22,r2:[.03,.028,.018,.01,.003]})}
function drawEye(m,t,s){const R=.255,y=lerp(.60+.025*Math.sin(t*1.6),.30,s),FL=[.42,.135,.125],bl=Math.pow(Math.max(0,Math.sin(t*.83)),40),op=lerp(.86*(1-bl),.02,smooth(0,1,s));
for(let i=0;i<13;i++){const a=i*TAU/13+.1,x=Math.sin(a),z=Math.cos(a),q=hash(i,2),wv=Math.sin(t*2.4+i*1.7)*.06*(1-s*.8),r=.13+.05*q,l=.2+.11*q;tube([[x*.12,y-R*.72,z*.12],[x*r,lerp(y,.1,.42),z*r],[x*l+wv*z,Math.max(.035,.13-.08*q),z*l-wv*x],[x*(l+.07)+wv*z*2,.018,z*(l+.07)-wv*x*2],[x*(l+.13)+wv*z*2.6,.022+.03*(i%3===0),z*(l+.13)-wv*x*2.6]],[.036,.027,.02,.012,.0015],{m:8,c:i%3?[.30,.07,.085]:[.38,.12,.11],vs:3},{seg:9,n:22})}
at([0,y,0],0,0,Math.sin(t*.7)*.05,1,()=>{
at([0,0,0],Math.sin(t*.6)*.3+Math.sin(t*1.7)*.07,Math.sin(t*.8)*.12-.05,0,1,()=>grid(seg(44),seg(34),1,(u,v)=>{const a=u*TAU,b=v*Math.PI,q=R*(1+.045*Math.exp(-Math.pow(b/.42,2)));return[-Math.sin(b)*Math.sin(a)*q,Math.sin(b)*Math.cos(a)*q,Math.cos(b)*q]},{m:10,c:[1,1,1],uv:(u,v)=>[.5+.5*v*Math.sin(u*TAU),.5+.5*v*Math.cos(u*TAU)]},1));
/* ögonlock som omsluter hela ögat */
for(const e of[1,-1]){const edge=e>0?op*.78:op*.62,K=(u,v,k)=>{const a=(u-.5)*Math.PI*.995,f=lerp(edge*Math.cos(a*.92),e>0?3.3:2.99,v),wr=1+.022*Math.sin(f*17+Math.sin(a*3)*2)*smooth(0,.12,v)*smooth(1,.8,v)+.012*Math.sin(a*23+f*5);const q=R*k*wr;return[Math.sin(a)*q,e*Math.cos(a)*Math.sin(f)*q,Math.cos(a)*Math.cos(f)*q]};
grid(seg(34),seg(32),0,(u,v)=>K(u,v,1.075),{m:8,us:2,vs:2,g:.38,c:(u,v)=>v<.05?[.5,.10,.10]:[FL[0]*(1-.35*v),FL[1]*(1-.3*v),FL[2]*(1-.2*v)]},e<0);
tube(Array.from({length:13},(_,i)=>K(i/12,0,1.045)),[.004,.017,.021,.017,.004],{m:8,c:[.46,.09,.09],vs:4,g:.6},{seg:8,n:30,ref:[0,0,1]})}
for(let i=0;i<9;i++){const a=i*2.4,b=1.95+.3*(i%3),d=[Math.sin(b)*Math.sin(a),Math.sin(b)*Math.cos(a)*.9+.1,Math.cos(b)];tube([mul(d,R),mul(d,R*1.35),add(mul(d,R*1.62),[0,-.05,-.03+.02*Math.sin(t*2+i)])],[.028,.015,.002],{m:8,c:[.33,.09,.09]},{seg:8,n:10})}})}


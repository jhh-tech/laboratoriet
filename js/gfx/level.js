/* Bygger labbet: väggar, dörrar, skyltar, inredning, skräp och ljuskarta. */
/* ---------- banan ---------- */
const stat=new Mesh(260000),deco=new Mesh(12000),dyn=new Mesh(60000,1),handM=new Mesh(16000,1);
let lamps=[],signs=[],texL=null;const STEEL=[.34,.36,.37],DARK=[.07,.075,.08];
function buildWorld(){B=stat;B.reset();deco.reset();T=T0;LOD=1;lamps=[];
const rnd=(x,y,k)=>hash(x+.5,y+.5,k),doorSet=new Set(DOORS.map(d=>d+''));
for(const c of[...emptyCells].sort((a,b)=>hash(a.x,a.y,3)-hash(b.x,b.y,3)))if(!lamps.some(l=>Math.hypot(l.x-c.x,l.z-c.y)<3.1)&&!doorSet.has((c.x|0)+','+(c.y|0)))lamps.push({x:c.x,z:c.y,k:Math.hypot(c.x-1.5,c.y-1.5)<2?1:[0,1,2,1,2][lamps.length%5]});
for(const{x,z,k}of lamps){const a=hash(x,z,8)<.5,h=a?[.34,.018,.07]:[.07,.018,.34],bad=k===0;at([x,H-.02,z],0,bad?.0:0,bad&&hash(x,z)<.6?.25:0,1,()=>{box([0,0,0],h,{m:5,c:STEEL});for(const s of[-.035,.035]){const p=a?[.31,-.028,s]:[s,-.028,.31];tube([[-p[0]*(a?1:-1),-.028,a?s:-.31],p],.011,{m:9,c:[.85,1,.95],e:k===1?2:k===2?3:0,g:.8},{n:1,seg:6})}})}
for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(MAP[y][x])continue;const v=.82+.3*rnd(x,y,1),cx=x+.5,cz=y+.5;
quad([cx,0,cz],[.5,0,0],[0,0,.5],[0,1,0],{m:3,c:[v,v,v]},[x*1,y*1,x+1,y+1]);quad([cx,H,cz],[.5,0,0],[0,0,.5],[0,-1,0],{m:4,c:[v,v,v]},[x,y,x+1,y+1]);
const isDoor=doorSet.has(x+','+y);
for(const[nx,nz]of[[1,0],[-1,0],[0,1],[0,-1]]){const t=MAP[y-nz]?.[x-nx];if(!t)continue;/* normalen pekar in mot rutan */
const w=[cx-nx*.5,0,cz-nz*.5],r=[nz,0,-nx],n=[nx,0,nz],k=.8+.35*rnd(x*3+nx,y*3+nz,2),P=(a,b,c)=>[w[0]+r[0]*a+n[0]*c,b,w[2]+r[2]*a+n[2]*c],R=s=>mul(r,s),Bx=(a,b,c,ha,hb,hc,st)=>{const p=P(a,b,c);box(p,[Math.abs(r[0])*ha+Math.abs(n[0])*hc,hb,Math.abs(r[2])*ha+Math.abs(n[2])*hc],st)};
quad([w[0],H/2,w[2]],R(.5),[0,H/2,0],n,{m:t===3?2:t===2?1:0,c:t===3?[.7,.7,.7]:t===2?[k*.72,k*.74,k*.72]:[k*.8,k*.8,k*.8]});
const z=rnd(x*7+nx*2,y*7+nz*3,5),z2=rnd(x*5+nx,y*5+nz*2,6);
if(t===3){B=deco;decal(P(0,1.0,.035),R(.23),[0,.23,0],n,D.exit,.5,1,.55);B=stat;Bx(0,1.0,.015,.235,.122,.015,{m:5,c:DARK});Bx(.27,.5,.02,.012,.07,.02,{m:5,c:[.6,.6,.6],g:.7});
/* skylt som sticker ut från väggen, så att dörren syns från sidan också */
Bx(0,1.0,.25,.012,.105,.2,{m:5,c:DARK});B=deco;for(const q of[-1,1])decal(P(.016*q,1.0,.25),mul(n,.195*-q),[0,.195,0],mul(r,q),D.exit,.5,1,.55);B=stat;continue}
Bx(0,.03,.006,.5,.03,.006,{m:5,c:[.10,.11,.11]});
const ln=nx?x*2+(nx>0):900+y*2+(nz>0);
if(hash(ln,1.3)<.62){const hh=H-.09,col=hash(ln,2)<.5?[.42,.20,.12]:[.32,.36,.36];tube([P(-.5,hh,.05),P(.5,hh,.05)],.024,{m:5,c:col,us:.3},{n:1,seg:8,cap:false});tube([P(-.03,hh,.05),P(.03,hh,.05)],.032,{m:5,c:col,us:.3},{n:1,seg:8});if(hash(ln,4)<.5)tube([P(-.5,hh-.055,.035),P(.5,hh-.055,.035)],.012,{m:5,c:DARK,us:.2},{n:1,seg:6,cap:false})}
if(!isDoor){
if(z<.09){for(const h of[.32,.56,.8]){Bx(0,h,.06,.34,.008,.055,{m:5,c:STEEL});for(let i=0;i<6;i++){const q=rnd(x*9+i,y*9+h*10,nx+nz*2);if(q<.35)continue;const a=-.28+i*.112,rr=.018+.014*q,hh=.05+.07*q,g=q>.86;tube([P(a,h+.012,.06),P(a,h+hh,.06)],[rr,rr,rr*.95,rr*.5],{m:9,c:g?[.12,.75,.25]:q>.6?[.24,.16,.07]:[.22,.30,.30],g:.95,e:g?.12:0},{n:4,seg:8})}}for(const s of[-.33,.33])Bx(s,.45,.06,.008,.44,.055,{m:5,c:STEEL})}
else if(z<.15){Bx(.05,.58,.035,.13,.17,.035,{m:5,c:[.26,.30,.28]});Bx(.05,.58,.073,.11,.15,.004,{m:5,c:[.32,.36,.33]});ball(P(.1,.66,.08),[.009,.009,.009],{m:9,c:[1,.06,.03],e:1.4},6,5);tube([P(.05,.75,.03),P(.05,H,.03)],.012,{m:5,c:DARK},{n:1,seg:6})}
else if(z<.21){Bx(0,.84,.012,.2,.1,.012,{m:5,c:STEEL});for(let i=0;i<6;i++)Bx(0,.765+i*.03,.028,.175,.005,.008,{m:5,c:DARK})}
else if(z<.27){for(let i=0;i<9;i++)Bx(-.24+i*.06,.24,.045,.022,.17,.028,{m:5,c:[.42,.42,.38]});tube([P(.27,.1,.045),P(.33,.1,.045),P(.33,0,.045)],.01,{m:5,c:STEEL},{seg:6})}
else if(z<.31)tube([P(.3,0,.04),P(.3,H-.09,.04)],.022,{m:5,c:[.42,.2,.12]},{n:1,seg:8,cap:false});}
if(z>.31||isDoor){B=deco;const p=(a,b,s,i,g,al)=>decal(P(a,b,.004+.001*i),R(s),[0,s,0],n,i,g,al);if(z2<.07)p(.1,.55,.16,D.hand,.75);else if(z2<.13)p(-.05,.6,.26,D.splat,.8);else if(z2<.17)p(0,.72,.3,D.drips,.85);else if(z2<.27)p(.08,.6,.34,D.crack,.1,.9);else if(z2<.33)p(0,.66,.17,D.sign,.35);else if(z2<.38)p(.05,.55,.24,D.claw,.1);else if(z2<.55)p(0,.5,.45,D.grime,.15);B=stat}}
/* karmar runt dörröppningar */
if(isDoor){const ns=!!MAP[y][x-1]&&!!MAP[y][x+1],st={m:5,c:[.20,.22,.21]};for(const s of[-1,1])box(ns?[cx+s*.465,H*.45,cz]:[cx,H*.45,cz+s*.465],ns?[.035,H*.45,.06]:[.06,H*.45,.035],st);box([cx,H*.94,cz],ns?[.5,H*.06,.06]:[.06,H*.06,.5],st)}
B=deco;const f=rnd(x,y,9),fl=(i,s,g,a)=>{const q=rnd(x,y,11)*TAU;decal([cx,.003+f*.002,cz],[Math.cos(q)*s,0,Math.sin(q)*s],[-Math.sin(q)*s,0,Math.cos(q)*s],[0,1,0],i,g,a)};if(f<.05)fl(D.splat2,.34,.85,1);else if(f<.09)fl(D.smear,.48,.8,1);else if(f<.3)fl(D.grime,.55,.2,1);else if(f<.34)fl(D.crack,.4,.1,.8);B=stat}
/* vägvisare i korridorerna: pilen följer kortaste vägen till utgången */
{const near={},q=[];for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(MAP[door.y+b]?.[door.x+a]===0){near[[door.x+a,door.y+b]]=[door.x+a,door.y+b,0];q.push([door.x+a,door.y+b,0])}
for(let i=0;i<q.length;i++){const[x,y,d]=q[i];for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(MAP[y+b]?.[x+a]===0&&!near[[x+a,y+b]]){near[[x+a,y+b]]=[x,y,d+1];q.push([x+a,y+b,d+1])}}
const L=[1,7,13,19,25],put=[],gap=[2.6,3.2,4,5.5][LEVELS.indexOf(cfg)]||3;signs=[];B=deco;for(const[x,y,d]of q){if(d<2||!(L.includes(x)||L.includes(y))||put.some(p=>Math.hypot(p[0]-x,p[1]-y)<gap))continue;const[tx,ty]=near[[x,y]],sx=tx-x,sy=ty-y;
for(const[nx,nz]of[[1,0],[-1,0],[0,1],[0,-1]]){const z=rnd(x*7+nx*2,y*7+nz*3,5),r=[nz,0,-nx],k=sx*r[0]+sy*r[2];if(!k||!MAP[y-nz]?.[x-nx]||MAP[y-nz][x-nx]===3||(z<.21&&!doorSet.has(x+','+y)))continue;const w=[x+.5-nx*.488,.86,y+.5-nz*.488];
decal(w,mul(r,.17),[0,.17,0],[nx,0,nz],k>0?D.right:D.left,.5,1,.42);put.push([x,y]);signs.push([x,y,nx,nz,k]);break}}B=stat}
for(const d of debris)buildDebris(d);
stat.upload();deco.upload();bakeLight()}
function buildDebris(d){const q=(k)=>hash(d.seed*13.7,k),a=d.seed*4;world(d.x,0,d.y,a,1,()=>{
if(d.kind==='glass'){for(let i=0;i<11;i++)at([(q(i)-.5)*.32,.006,(q(i+20)-.5)*.32],q(i+40)*6,(q(i+60)-.5)*.5,.15,1,()=>{const s=.012+.028*q(i+80);grid(2,1,0,(u,v)=>[(u-.5)*s*2*(1-v),.004,v*s*2.4],{m:9,c:[.30,.42,.42],g:1})})}
else if(d.kind==='chair'){at([0,.075,0],0,1.45,.12,1,()=>{const m={m:5,c:[.30,.31,.32]};tube([[0,.0,0],[0,.028,0]],[.105,.11,.105],{m:11,c:[.12,.045,.035]},{n:3,seg:16});for(let i=0;i<4;i++){const s=i*TAU/4+.78,x=Math.sin(s),z=Math.cos(s);tube([[x*.06,0,z*.06],[x*.1,-.27,z*.1]],.008,m,{n:1,seg:6})}tube(Array.from({length:9},(_,i)=>[Math.sin(i*TAU/8)*.085,-.17,Math.cos(i*TAU/8)*.085]),.005,m,{seg:5,n:16})})}
else if(d.kind==='beaker'){at([.06,.03,0],.4,0,0,1,()=>tube([[0,0,-.07],[0,0,.0],[0,0,.03],[0,0,.07]],[.03,.032,.012,.014],{m:9,c:[.32,.42,.40],g:1},{seg:12,n:10}));const b=B;B=deco;decal([-.05,.006,.06],[.17,0,0],[0,0,.17],[0,1,0],D.goo,.95,1,.28);B=b}
else if(d.kind==='papers'){const b=B;B=deco;for(let i=0;i<4;i++){const y=q(i)*6,s=.085;decal([(q(i+5)-.5)*.34,.006+i*.0025,(q(i+9)-.5)*.34],[Math.cos(y)*s,0,Math.sin(y)*s],[-Math.sin(y)*s,0,Math.cos(y)*s],[0,1,0],q(i+12)<.35?D.paper2:D.paper,.15)}B=b}
else if(d.kind==='monitor'){const on=q(1)<.4;at([0,.105,0],0,.22,.28,1,()=>{const s={m:9,c:[.23,.215,.17]};box([0,0,.0],[.125,.1,.035],s);grid(4,4,1,(u,v)=>{const k=1-v*.35,c=[[-1,-1],[1,-1],[1,1],[-1,1]][Math.round(u*4)%4];return[c[0]*.115*k,c[1]*.09*k,-.03-v*.13]},s,1);box([0,0,.036],[.105,.078,.002],{m:9,c:[.02,.02,.02]});grid(8,6,0,(u,v)=>[(u-.5)*.195,(v-.5)*.142,.040+.012*Math.sin(u*Math.PI)*Math.sin(v*Math.PI)],{m:9,c:on?[.10,.32,.36]:[.02,.025,.025],g:1,e:on?.16:0})})}
else if(d.kind==='cables'){for(let i=0;i<4;i++)tube(Array.from({length:6},(_,k)=>[(q(i*9+k)-.5)*.42,.010+.022*q(i*5+k+30)*(k%2),(k/5-.5)*.55]),.0075,{m:9,c:[[.03,.03,.03],[.22,.03,.025],[.03,.03,.035],[.2,.15,.03]][i]},{seg:5,n:16})}
else{const b=B;B=deco;decal([0,.0045,0],[.36,0,0],[0,0,.32],[0,1,0],D.puddle,.97);B=b}})}
/* ljuskarta: vilka golvytor varje taklampa faktiskt når, plus skugga i hörnen */
function bakeLight(){const S=8,W=N*S,L=new Float32Array(W*W*4),open=new Uint8Array(W*W);const src=lamps.filter(l=>l.k).map(l=>({x:l.x,z:l.z,c:l.k-1,p:1}));
for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(MAP[door.y+b]?.[door.x+a]===0)src.push({x:door.x+.5+a*.62,z:door.y+.5+b*.62,c:2,p:1});
for(let j=0;j<W;j++)for(let i=0;i<W;i++)open[j*W+i]=MAP[j/S|0][i/S|0]?0:1;
for(const s of src)for(let j=Math.max(0,(s.z-4.5)*S|0);j<Math.min(W,(s.z+4.5)*S);j++)for(let i=Math.max(0,(s.x-4.5)*S|0);i<Math.min(W,(s.x+4.5)*S);i++){const k=j*W+i;if(!open[k])continue;const x=(i+.5)/S,z=(j+.5)/S,d=Math.hypot(x-s.x,z-s.z);if(d>4.5)continue;let ok=1;for(let q=.1;q<d&&ok;q+=.1)if(MAP[s.z+(z-s.z)*q/d|0][s.x+(x-s.x)*q/d|0])ok=0;if(ok)L[k*4+s.c]+=s.p*.95/(1+d*d*(s.c===2?1.6:.95))*smooth(4.5,2.2,d)}
for(let j=0;j<W;j++)for(let i=0;i<W;i++){let s=0;for(let b=-3;b<4;b++)for(let a=-3;a<4;a++)s+=open[clamp(j+b,0,W-1)*W+clamp(i+a,0,W-1)];L[(j*W+i)*4+3]=s/49}
let ok=open.slice();for(let p=0;p<3;p++){const nx=ok.slice(),M=L.slice();for(let j=1;j<W-1;j++)for(let i=1;i<W-1;i++){const k=j*W+i;if(ok[k])continue;let n=0,s=[0,0,0,0];for(const o of[1,-1,W,-W,W+1,W-1,1-W,-1-W])if(ok[k+o]){n++;for(let c=0;c<4;c++)s[c]+=L[(k+o)*4+c]}if(n){nx[k]=1;for(let c=0;c<4;c++)M[k*4+c]=s[c]/n}}L.set(M);ok=nx}
const o=new Uint8Array(W*W*4);for(let i=0;i<L.length;i++)o[i]=(i&3)===3?L[i]*255:Math.sqrt(clamp(L[i]))*255;
if(texL)gl.deleteTexture(texL);texL=tex2(W,W,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,o)}


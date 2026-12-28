/* Renderingsmål, kamera och renderScene(). */
/* ---------- renderingsmål ---------- */
const SH=1024,shT=gl.createTexture(),shF=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,shT);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SH,SH);for(const[k,v]of[[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
gl.bindFramebuffer(gl.FRAMEBUFFER,shF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,shT,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
let RT=null,resScale=Math.min(window.devicePixelRatio||1,1.6);
function resizeCanvas(){renderW=Math.max(2,Math.round(innerWidth*resScale));renderH=Math.max(2,Math.round(innerHeight*resScale));canvas.width=renderW;canvas.height=renderH;
if(RT){RT.t.forEach(x=>gl.deleteTexture(x));RT.f.forEach(x=>gl.deleteFramebuffer(x));RT.r.forEach(x=>gl.deleteRenderbuffer(x))}
const fm=HDR?gl.RGBA16F:gl.RGBA8,ty=HDR?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,mk=(w,h)=>{const t=tex2(w,h,fm,gl.RGBA,ty,null),f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return[t,f]};
const smp=Math.min(4,(gl.getInternalformatParameter(gl.RENDERBUFFER,fm,gl.SAMPLES)||[0])[0]||0),r1=gl.createRenderbuffer(),r2=gl.createRenderbuffer(),mf=gl.createFramebuffer();
gl.bindRenderbuffer(gl.RENDERBUFFER,r1);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,smp,fm,renderW,renderH);gl.bindRenderbuffer(gl.RENDERBUFFER,r2);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,smp,gl.DEPTH_COMPONENT24,renderW,renderH);
gl.bindFramebuffer(gl.FRAMEBUFFER,mf);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,r1);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,r2);
const bw=Math.max(1,renderW>>2),bh=Math.max(1,renderH>>2),a=mk(renderW,renderH),b=mk(bw,bh),c=mk(bw,bh);RT={t:[a[0],b[0],c[0]],f:[a[1],b[1],c[1],mf],r:[r1,r2],bw,bh}}

/* ---------- matriser ---------- */
const mm=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)o[i*4+j]=a[j]*b[i*4]+a[4+j]*b[i*4+1]+a[8+j]*b[i*4+2]+a[12+j]*b[i*4+3];return o};
const persp=(tx,ty,n,f)=>[1/tx,0,0,0,0,1/ty,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0];
const look=(e,f,roll=0)=>{f=norm(f);let r=norm(cross(f,[0,1,0])),u=cross(r,f);if(roll){const c=Math.cos(roll),s=Math.sin(roll),a=add(mul(r,c),mul(u,s));u=add(mul(u,c),mul(r,-s));r=a}return[r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,-dot(r,e),-dot(u,e),dot(f,e),1]};

/* ---------- en bildruta ---------- */
let fa=null,fp=0,lastR=0,slow=0,frames=0;
function renderScene(t,dt){
const sway=state==='menu',bobA=moving&&state==='play'?1:0;view.b+=(bobA-view.b)*Math.min(1,dt*8);
const by=Math.abs(Math.sin(bob))*.022*view.b,bx=Math.cos(bob)*.008*view.b,f2=[player.dirX,player.dirY],rt=[-f2[1],0,f2[0]],pit=sway?Math.sin(t*.3)*.02:0;
const E=[player.x+rt[0]*bx,EYE+by-.012+Math.sin(t*1.4)*.003,player.y+rt[2]*bx],F=norm([f2[0],pit+recoil*.12,f2[1]]);
const tx=Math.hypot(player.planeX,player.planeY),ty=tx*renderH/renderW,VP=mm(persp(tx,ty,.03,40),look(E,F,Math.cos(bob)*.004*view.b));
/* ficklampan släpar efter blicken lite */
if(fa===null)fa=player.a;fa+=Math.atan2(Math.sin(player.a-fa),Math.cos(player.a-fa))*Math.min(1,dt*11);const FD=norm([Math.cos(fa),.0+Math.sin(bob*.5)*.018*view.b+Math.sin(t*.9)*.008,Math.sin(fa)]);
const FP=add(E,add(mul(rt,-.055),[0,-.075,0])),LV=mm(persp(.92,.92,.04,16),look(FP,FD));
/* rörliga ting */
B=dyn;B.reset();const mo=[];
for(const m of monsters){const d=Math.hypot(m.x-player.x,m.y-player.y);if(m.lx===undefined){m.lx=m.x;m.ly=m.y;m.ph=0;m.slp=0;m.fa=m.face??0}
m.ph+=Math.min(.2,Math.hypot(m.x-m.lx,m.y-m.ly));m.lx=m.x;m.ly=m.y;m.slp=clamp(m.slp+(m.sleepTimer>0?dt*1.6:-dt*2));const s=smooth(0,1,m.slp),tf=m.face??m.fa;m.fa+=Math.atan2(Math.sin(tf-m.fa),Math.cos(tf-m.fa))*Math.min(1,dt*7);
mo.push(m.x,m.y,m.type==='tall'?.3:.5);const front=(m.x-player.x)*f2[0]+(m.y-player.y)*f2[1];if(d>13||front<-.9)continue;LOD=(d<3?1:d<6?.7:.5)*(touch?.82:1);const near=d<3.4&&sees(m,player)?smooth(3.4,1.1,d):0,b0=B.nv;
world(m.x,0,m.y,m.fa,m.type==='plant'?1.12:m.type==='tall'?1.03:1.05,()=>inst(m.type,(frameNo+monsters.indexOf(m))%(d<6?2:3)===0,()=>m.type==='tall'?drawTall(m,t,s,near):m.type==='plant'?drawPlant(m,t,s,near):drawEye(m,t,s)));keepOut(b0,m.x,m.y)}frameNo++;
while(mo.length<9)mo.push(-99,-99,.1);LOD=1;
const pl=[],pc=[];const seen2=items.filter(i=>!i.taken).map(i=>[Math.hypot(i.x-player.x,i.y-player.y),i]).filter(a=>a[0]<11).sort((a,b)=>(b[1].kind==='key')-(a[1].kind==='key')||a[0]-b[0]);const pr=[];
for(const[d,i]of seen2){LOD=d<4?1:.6;const y=.30+.025*Math.sin(t*2+i.x);world(i.x,y,i.y,t*1.1+i.x,i.kind==='key'?1.55:1.05,()=>inst(i.kind+(d<4),0,i.kind==='key'?drawKey:i.kind==='drink'?drawCan:()=>drawGun(true)));if(pl.length<9&&(d<1||sees(player,i))){pr.push(i.kind==='key'?4.5:2.6);pl.push(i.x,y+.05,i.y);pc.push(...(i.kind==='key'?[1,.62,.18,.62+.16*Math.sin(t*3)]:i.kind==='drink'?[.15,1,.3,.13]:[.15,.7,1,.13]))}}
while(pr.length<4)pr.push(2.6);while(pl.length<9){pl.push(0,-9,0);pc.push(0,0,0,0)}pl.push(...add(E,add(mul(F,.35),[0,.05,0])));pc.push(.5,.9,1,flash>0?1.4*flash/.18:0);
dyn.upload();
/* händer: placeras efter skärmformen så att knapparna inte täcker dem */
handM.reset();if(!sway){B=handM;LOD=1;const po=renderW<renderH,z=.34,sx=tx*z,sy=ty*z,yb=po?-.40:-.74,hb=Math.sin(bob)*.006*view.b,hb2=Math.abs(Math.cos(bob))*.007*view.b,lag=clamp(Math.atan2(Math.sin(fa-player.a),Math.cos(fa-player.a)),-.4,.4)*.12,k=po?.86:1;
T={o:E,r:rt,u:cross(rt,F),f:F,s:1};const base=T;
const ex=po?sx*.62:Math.min(sx*.5,.2);
at([-ex+hb+lag,sy*yb+hb2,z],-.10,.12,.0,k,()=>{inst('lampa',0,()=>{tube([[0,0,-.075],[0,0,-.07],[0,0,.05],[0,0,.065],[0,0,.085],[0,0,.125]],[.019,.0215,.0215,.024,.034,.035],{m:5,c:[.13,.14,.15],g:.55,us:.5},{seg:20,n:22});for(let i=0;i<5;i++)tube([[0,0,-.055+i*.008],[0,0,-.0515+i*.008]],.0232,{m:9,c:[.04,.04,.045]},{seg:18,n:1});tube([[0,0,.119],[0,0,.129]],.0375,{m:5,c:[.4,.41,.42],g:.7},{seg:20,n:1});ball([0,.0245,.045],[.006,.004,.009],{m:9,c:[.5,.04,.03]},8,6);
fist(-1,.0215);arm(-1,[-.032,-.018,-.03],[-.10,-.17,-.26])});if(hasKey)at([.022,-.055,.072],1.2,0,Math.sin(bob+.6)*.25*view.b+Math.sin(t*2)*.05,.34,()=>inst('nyckelring',0,()=>{drawKey();tube([[0,.115,0],[0,.16,0]],.003,{m:5,c:STEEL},{n:1,seg:5})}))});
const rc=recoil/.25;if(boost>6.8){const q=smooth(8,7.6,boost);at([lerp(ex,ex*.35,q)-hb,sy*yb+lerp(-.05,.05,q),z-.04],.2,q*.7,.1,k*1.05,()=>inst('dryck',0,()=>{at([0,.0,0],0,0,0,1,drawCan);at([0,0,0],0,Math.PI/2,0,1,()=>fist(1,.034));arm(1,[.045,-.02,-.02],[.1,-.2,-.24])}))}
else at([ex-hb+lag,sy*yb+hb2+.006+rc*.012,z-rc*.05],.09,.05+rc*.28,-.05,k*1.05,()=>inst('pistol'+(ammo>0),0,()=>{drawGun(ammo>0);at([0,-.045,-.045],0,1.32,0,1,()=>fist(1,.0165));arm(1,[.022,-.062,-.075],[.10,-.2,-.30])}));
T=T0;handM.upload()}

/* skuggor från ficklampan */
gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.bindFramebuffer(gl.FRAMEBUFFER,shF);gl.viewport(0,0,SH,SH);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,2);gl.useProgram(PZ.p);gl.uniformMatrix4fv(PZ.u.VP,false,LV);stat.draw();dyn.draw();gl.disable(gl.POLYGON_OFFSET_FILL);
/* scen */
gl.bindFramebuffer(gl.FRAMEBUFFER,RT.f[3]);gl.viewport(0,0,renderW,renderH);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
const u=PS.u;gl.useProgram(PS.p);[[gl.TEXTURE_2D_ARRAY,texA,u.tA],[gl.TEXTURE_2D_ARRAY,texN,u.tN],[gl.TEXTURE_2D,texL,u.tL],[gl.TEXTURE_2D,texD,u.tD],[gl.TEXTURE_2D,shT,u.tS]].forEach(([k,x,l],i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(k,x);gl.uniform1i(l,i)});
const dk=cfg.darkness,fI=(5.2-dk*1.5)*(.72+.28*lamp),la=1-dk*.62,hum=.85+.15*Math.sin(t*2.3)*Math.sin(t*1.1+1);
gl.uniformMatrix4fv(u.VP,false,VP);gl.uniformMatrix4fv(u.LV,false,LV);gl.uniform3fv(u.E,E);gl.uniform3fv(u.FP,FP);gl.uniform3fv(u.FD,FD);gl.uniform4f(u.FL,fI,la*(.45+.55*lamp),la*lamp*lamp*hum,1.25/cfg.fogDist);gl.uniform3fv(u.PL,pl);gl.uniform4fv(u.PC,pc);gl.uniform4fv(u.PR,pr);gl.uniform3fv(u.MO,mo.slice(0,9));
gl.uniform1f(u.decal,0);gl.uniform1f(u.hand,0);stat.draw();dyn.draw();
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(-1,-2);gl.uniform1f(u.decal,1);deco.draw();gl.disable(gl.POLYGON_OFFSET_FILL);
gl.useProgram(PD.p);gl.blendFunc(gl.ONE,gl.ONE);gl.uniformMatrix4fv(PD.u.VP,false,VP);gl.uniform3fv(PD.u.E,E);gl.uniform3fv(PD.u.FD,FD);gl.uniform1f(PD.u.T,t);gl.uniform1f(PD.u.S,renderH/ty);gl.uniform1f(PD.u.I,fI*.055);gl.bindVertexArray(emptyVAO);gl.drawArrays(gl.POINTS,0,420);
gl.disable(gl.BLEND);gl.depthMask(true);
if(handM.ni){gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(PS.p);gl.uniform1f(u.decal,0);gl.uniform1f(u.hand,1);handM.draw()}
/* efterbehandling */
gl.disable(gl.DEPTH_TEST);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,RT.f[3]);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,RT.f[0]);gl.blitFramebuffer(0,0,renderW,renderH,0,0,renderW,renderH,gl.COLOR_BUFFER_BIT,gl.NEAREST);
gl.activeTexture(gl.TEXTURE0);gl.bindVertexArray(emptyVAO);gl.useProgram(PB.p);gl.uniform1i(PB.u.t,0);gl.viewport(0,0,RT.bw,RT.bh);
const pass=(src,dst,x,y,th)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,dst);gl.bindTexture(gl.TEXTURE_2D,src);gl.uniform2f(PB.u.d,x,y);gl.uniform1f(PB.u.th,th);gl.drawArrays(gl.TRIANGLES,0,3)};
pass(RT.t[0],RT.f[1],1/renderW,1/renderH,.75);for(const k of[1,2.2]){pass(RT.t[1],RT.f[2],k/RT.bw,0,0);pass(RT.t[2],RT.f[1],0,k/RT.bh,0)}
let nd=99;if(state==='play')for(const m of monsters)if(m.sleepTimer<=0)nd=Math.min(nd,Math.hypot(m.x-player.x,m.y-player.y));view.d+=(smooth(3.5,.8,nd)-view.d)*Math.min(1,dt*4);
gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,renderW,renderH);gl.useProgram(PC.p);gl.uniform1i(PC.u.t,0);gl.uniform1i(PC.u.b,1);gl.uniform3f(PC.u.Q,t,view.d,boost>0?1:0);gl.bindTexture(gl.TEXTURE_2D,RT.t[0]);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,RT.t[1]);gl.drawArrays(gl.TRIANGLES,0,3);gl.activeTexture(gl.TEXTURE0)}
const view={b:0,d:0};
/* sänk upplösningen automatiskt på långsammare enheter */
function autoQuality(ms){if(document.hidden||ms>400)return;frames++;slow+=ms;if(frames>=45){const a=slow/frames;frames=0;slow=0;if(a>25&&resScale>.55){resScale=Math.max(.55,resScale*.8);resizeCanvas()}}}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();location.reload()});


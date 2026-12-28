/* Geometribyggare: rutnät, slangar, lådor och cachade modeller. */
/* ---------- geometribyggare ---------- */
const FV=14;
class Mesh{constructor(n,dyn){this.v=new Float32Array(n*FV);this.i=new Uint32Array(n*6);this.nv=this.ni=0;this.max=n;this.dyn=dyn;this.vao=gl.createVertexArray();this.vb=gl.createBuffer();this.ib=gl.createBuffer();gl.bindVertexArray(this.vao);gl.bindBuffer(gl.ARRAY_BUFFER,this.vb);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,this.ib);let o=0;[3,3,2,4,2].forEach((s,k)=>{gl.enableVertexAttribArray(k);gl.vertexAttribPointer(k,s,gl.FLOAT,false,FV*4,o*4);o+=s})}
reset(){this.nv=this.ni=0}
upload(){const u=this.dyn?gl.DYNAMIC_DRAW:gl.STATIC_DRAW;gl.bindVertexArray(this.vao);gl.bindBuffer(gl.ARRAY_BUFFER,this.vb);gl.bufferData(gl.ARRAY_BUFFER,this.v.subarray(0,this.nv*FV),u);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,this.i.subarray(0,this.ni),u)}
draw(){if(this.ni){gl.bindVertexArray(this.vao);gl.drawElements(gl.TRIANGLES,this.ni,gl.UNSIGNED_INT,0)}}}
let B,T;const T0={o:[0,0,0],r:[1,0,0],u:[0,1,0],f:[0,0,1],s:1};
const dirT=(t,p)=>[t.r[0]*p[0]+t.u[0]*p[1]+t.f[0]*p[2],t.r[1]*p[0]+t.u[1]*p[1]+t.f[1]*p[2],t.r[2]*p[0]+t.u[2]*p[1]+t.f[2]*p[2]];
const ptT=(t,p)=>add(t.o,mul(dirT(t,p),t.s));
/* kör fn i ett lokalt system [höger, upp, framåt] */
function at(p,yaw,pitch,roll,s,fn){const old=T;let r=[1,0,0],u=[0,1,0],f=[0,0,1];const rot=(a,b,q)=>{const c=Math.cos(q),n=Math.sin(q);return[add(mul(a,c),mul(b,n)),add(mul(b,c),mul(a,-n))]};
if(yaw)[f,r]=rot(f,r,yaw);if(pitch)[f,u]=rot(f,u,pitch);if(roll)[r,u]=rot(r,u,roll);T={o:ptT(old,p),r:dirT(old,r),u:dirT(old,u),f:dirT(old,f),s:old.s*s};fn();T=old}
/* kartvinkel a: framåt = (cos a, sin a) */
const world=(x,y,z,a,s,fn)=>{T={o:[x,y,z],r:[-Math.sin(a),0,Math.cos(a)],u:[0,1,0],f:[Math.cos(a),0,Math.sin(a)],s};fn();T=T0};
function vert(p,n,u,v,c,g,m,e){if(B.nv>=B.max)return 0;const a=B.v;let k=B.nv*FV;const q=ptT(T,p),w=dirT(T,n);a[k++]=q[0];a[k++]=q[1];a[k++]=q[2];a[k++]=w[0];a[k++]=w[1];a[k++]=w[2];a[k++]=u;a[k++]=v;a[k++]=c[0];a[k++]=c[1];a[k++]=c[2];a[k++]=g;a[k++]=m;a[k]=e;return B.nv++}
const tri=(a,b,c)=>{if(B.ni+3<=B.i.length){B.i[B.ni++]=a;B.i[B.ni++]=b;B.i[B.ni++]=c}};
/* böjt rutnät med mjuka normaler. st: m material, c färg (eller funktion), g blankhet .5 = som materialet, e glöd */
function grid(nu,nv,wrap,fn,st,flip){const P=[],W=nu+1;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)P.push(fn(i/nu,j/nv));
const n=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const a=P[j*W+(i?i-1:wrap?nu-1:0)],b=P[j*W+(i<nu?i+1:wrap?1:nu)],c=P[Math.max(0,j-1)*W+i],d=P[Math.min(nv,j+1)*W+i];const x=cross(sub(b,a),sub(d,c)),l=Math.hypot(x[0],x[1],x[2]);n.push(l>1e-12?mul(x,(flip?-1:1)/l):null)}
for(const[j,k]of[[0,1],[nv,nv-1]])if(!n[j*W]){let s=[0,0,0];for(let i=0;i<nu;i++)s=add(s,n[k*W+i]||[0,0,0]);s=norm(s);for(let i=0;i<=nu;i++)n[j*W+i]=s}
const b0=B.nv;if(b0+P.length>B.max)return;const us=st.us||1,vs=st.vs||1;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const k=j*W+i,c=typeof st.c==='function'?st.c(i/nu,j/nv,P[k]):st.c,uv=st.uv?st.uv(i/nu,j/nv):[i/nu*us,j/nv*vs];vert(P[k],n[k]||[0,1,0],uv[0],uv[1],c,c[3]??st.g??.5,st.m??9,st.e||0)}
for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=b0+j*W+i;tri(a,a+1,a+W+1);tri(a,a+W+1,a+W)}}
let LOD=1;const seg=n=>Math.max(4,Math.round(n*LOD));
const ball=(c,r,st,nu=16,nv=12,disp)=>grid(seg(nu),seg(nv),1,(u,v)=>{const a=u*TAU,b=(v-.5)*Math.PI,k=[Math.cos(b)*Math.sin(a),Math.sin(b),Math.cos(b)*Math.cos(a)],q=disp?disp(k,u,v):1;return[c[0]+r[0]*k[0]*q,c[1]+r[1]*k[1]*q,c[2]+r[2]*k[2]*q]},st);
const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
const spl=(A,v)=>{const n=A.length-1,x=clamp(v)*n,i=Math.min(n-1,Math.floor(x)),t=x-i,p=k=>A[clamp(k,0,n)];return typeof A[0]==='number'?cr(p(i-1),p(i),p(i+1),p(i+2),t):[0,1,2].map(k=>cr(p(i-1)[k],p(i)[k],p(i+1)[k],p(i+2)[k],t))};
/* slang längs en mjuk kurva med varierande tjocklek */
function tube(pts,rad,st,o={}){const nv=seg(o.n||(pts.length-1)*5),nu=seg(o.seg||8),C=[],F=[];const d=norm(sub(pts[pts.length-1],pts[0])),ref=o.ref||(Math.abs(d[1])>.85?[0,0,1]:[0,1,0]);
for(let j=0;j<=nv;j++)C.push(spl(pts,j/nv));for(let j=0;j<=nv;j++){const t=norm(sub(C[Math.min(nv,j+1)],C[Math.max(0,j-1)]));let x=norm(cross(t,ref));F.push([t,x,cross(t,x)])}
const R=Array.isArray(rad)?v=>Math.max(.0004,spl(rad,v)):()=>rad,R2=o.r2?v=>Math.max(.0004,spl(o.r2,v)):R,cap=o.cap!==false?1:0,nn=nv+2*cap;
grid(nu,nn,1,(u,vv)=>{let j=Math.round(vv*nn)-cap,k=1,ex=0;if(j<0){j=0;k=.0;ex=-1}else if(j>nv){j=nv;k=0;ex=1}const v=j/nv,a=u*TAU,r=R(v)*k,r2=R2(v)*k,q=o.disp?o.disp(a,v):1,[t,x,y]=F[j],c=C[j],e=ex*R(v)*.6;return[0,1,2].map(i=>c[i]+t[i]*e+(x[i]*Math.cos(a)*r+y[i]*Math.sin(a)*r2)*q)},st)}
/* bygg en modell en gång och flytta sedan bara runt den; fresh = räkna om formen */
const models={},touch=matchMedia('(pointer:coarse)').matches;let frameNo=0;
/* håller kroppsdelar (blad, armar, tentakler) på rätt sida om väggarna */
function keepOut(b0,cx,cz){const a=B.v,e=.015;for(let j=b0;j<B.nv;j++){const k=j*FV;let x=a[k],z=a[k+2];const gx=Math.floor(cx),gz=Math.floor(cz);
if(x>=gx+1-e&&solid(gx+1,gz))x=gx+1-e;else if(x<gx+e&&solid(gx-1,gz))x=gx+e;const vx=Math.floor(x);
if(z>=gz+1-e&&solid(vx,gz+1))z=gz+1-e;else if(z<gz+e&&solid(vx,gz-1))z=gz+e;a[k]=x;a[k+2]=z}}
function inst(key,fresh,fn){let c=models[key];if(!c||fresh){if(!c)c=models[key]={v:new Float32Array(20000*FV),i:new Uint32Array(120000),nv:0,ni:0,max:20000};const b=B,t=T;c.nv=c.ni=0;B=c;T=T0;fn();B=b;T=t}
if(B.nv+c.nv>B.max||B.ni+c.ni>B.i.length)return;const a=B.v,q=c.v,{o,r,u,f,s}=T,b0=B.nv;let k=B.nv*FV;for(let j=0,e=c.nv*FV;j<e;j+=FV,k+=FV){const x=q[j],y=q[j+1],z=q[j+2],l=q[j+3],m=q[j+4],n=q[j+5];
a[k]=o[0]+(r[0]*x+u[0]*y+f[0]*z)*s;a[k+1]=o[1]+(r[1]*x+u[1]*y+f[1]*z)*s;a[k+2]=o[2]+(r[2]*x+u[2]*y+f[2]*z)*s;a[k+3]=r[0]*l+u[0]*m+f[0]*n;a[k+4]=r[1]*l+u[1]*m+f[1]*n;a[k+5]=r[2]*l+u[2]*m+f[2]*n;for(let h=6;h<FV;h++)a[k+h]=q[j+h]}
for(let j=0;j<c.ni;j++)B.i[B.ni+j]=c.i[j]+b0;B.nv+=c.nv;B.ni+=c.ni}
function quad(c,r,u,n,st,uv=[0,0,1,1]){const b=B.nv,k=st.c;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([i,j])=>vert(add(c,add(mul(r,i),mul(u,j))),n,i<0?uv[0]:uv[2],j<0?uv[1]:uv[3],k,st.g??.5,st.m??9,st.e||0));tri(b,b+1,b+2);tri(b,b+2,b+3)}
function box(c,h,st){for(const[n,r,u]of[[[1,0,0],2,1],[[-1,0,0],2,1],[[0,1,0],0,2],[[0,-1,0],0,2],[[0,0,1],0,1],[[0,0,-1],0,1]]){const R=[0,0,0],U=[0,0,0];R[r]=h[r];U[u]=h[u];quad(add(c,[n[0]*h[0],n[1]*h[1],n[2]*h[2]]),R,U,n,st,[0,0,h[r]*2+.02,h[u]*2+.02])}}
const decal=(c,r,u,n,i,g,a=1,e=0,col=[1,1,1])=>quad(c,r,u,n,{c:col,g:a,m:g,e},[(i%4+.01)/4,((i>>2)+.99)/4,(i%4+.99)/4,((i>>2)+.01)/4]);


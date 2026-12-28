/* GLSL: procedurella material, ljus, skuggor och efterbehandling. */
/* ---------- shaders ---------- */
function program(vs,fs){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(t);gl.shaderSource(h,'#version 300 es\nprecision highp float;precision highp int;\n'+s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}
['aP','aN','aU','aC','aM'].forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n.replace('[0]','')]=gl.getUniformLocation(p,n)}return{p,u}}
const FSQ=`out vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,0,1);}`;

/* Ytmaterial räknas ut på grafikkortet en gång vid start: färg, blankhet och relief */
const TEXFS=`in vec2 uv;uniform int L;layout(location=0)out vec4 oC;layout(location=1)out vec4 oN;
float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y*3.7);}
float vn(vec2 p,vec2 r){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
#define Q(a) h2(mod(i+a,r)+r*.37)
return mix(mix(Q(vec2(0)),Q(vec2(1,0)),f.x),mix(Q(vec2(0,1)),Q(vec2(1)),f.x),f.y);}
float fb(vec2 u,vec2 r){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(u*r,r);r*=2.;a*=.5;}return s;}
float rid(vec2 u,vec2 r){return 1.-abs(2.*fb(u,r)-1.)*2.;}
float edge(vec2 f,float w){vec2 d=min(f,1.-f);return smoothstep(0.,w,min(d.x,d.y));}
float M(vec2 u,out vec3 c,out float g){
 float n=fb(u,vec2(4)),n2=fb(u+.37,vec2(9)),fine=fb(u+.71,vec2(40)),h=0.;g=.2;c=vec3(.5);
 float drip=smoothstep(.45,.8,fb(vec2(u.x,u.y*.12),vec2(26,3)))*smoothstep(.1,1.,u.y);
 vec3 conc=mix(vec3(.22,.21,.2),vec3(.42,.4,.37),n2)*(.75+.5*fine);
 if(L==0){ /* kakel nertill, flagnande puts upptill */
  vec2 t=u*vec2(6,7),id=floor(t);float r=h2(id+3.),e=edge(fract(t),.07);
  if(u.y<5./7.){float gone=step(r,.07);c=mix(vec3(.09,.085,.075),mix(vec3(.50,.54,.51),vec3(.64,.65,.6),h2(id+9.)),e);g=mix(.1,.72,e);h=e*.55;
   float cr=smoothstep(.93,.99,rid(u+id*.13,vec2(5)))*step(.9,h2(id+21.));c*=1.-.75*cr;h-=cr*.3;
   c=mix(c,conc*.7,gone);h=mix(h,n2*.25,gone);g=mix(g,.08,gone);}
  else{float pe=smoothstep(.50,.54,n+.16*fine-.05);c=mix(vec3(.40,.44,.41)*(.85+.3*fine),conc*.75,pe);h=mix(.55,.3+fine*.2,pe);g=mix(.32,.06,pe);}
  if(u.y<.075){float s=step(.5,fract((u.x*8.+u.y*8.)));float w=smoothstep(.42,.6,n2+.2*fine);c=mix(mix(vec3(.03),vec3(.55,.38,.04),s),conc*.5,w);h=.62-.2*w;g=.3;}
  c*=mix(vec3(1),vec3(.42,.33,.22),drip*.8);c*=mix(.45,1.,smoothstep(0.,.3,u.y+.18*n));c*=.7+.6*n;}
 else if(L==1){ /* målad blocksten */
  vec2 t=u*vec2(3,6);t.x+=.5*mod(floor(t.y),2.);float e=edge(fract(t)*vec2(1)+0.,.035);float pe=smoothstep(.5,.56,fb(u+.2,vec2(5))+.14*fine-.03);
  vec3 pa=u.y<.5?vec3(.10,.20,.155):vec3(.36,.42,.35);if(abs(u.y-.5)<.012)pa=vec3(.05,.07,.06);
  c=mix(pa*(.8+.4*fine),conc*.75,pe);h=e*.4+(1.-pe)*.18+fine*.12;g=mix(.42,.06,pe);c*=.45+.55*e;
  c*=mix(vec3(1),vec3(.36,.3,.2),drip);c*=mix(.35,1.,smoothstep(0.,.35,u.y+.2*n));c*=.65+.7*n;}
 else if(L==2){ /* ståldörr */
  float ru=smoothstep(.5,.66,fb(u,vec2(6))+.25*(1.-smoothstep(0.,.3,u.y)));vec2 q=abs(u-vec2(.5,.45));
  float fr=step(.40,q.x)+step(.43,q.y);c=vec3(.33,.15,.05);h=.4;g=.45;
  float p1=edge(clamp((u-vec2(.17,.1))/vec2(.66,.3),0.,1.),.05),p2=edge(clamp((u-vec2(.17,.48))/vec2(.66,.32),0.,1.),.05);h+=.3*max(p1,p2);
  if(fr>0.){c=vec3(.10,.11,.12);h=.85;}
  if(u.y>.42&&u.y<.47&&q.x<.36){c=mix(vec3(.02),vec3(.6,.42,.03),step(.5,fract(u.x*9.+u.y*9.)));}
  vec2 w=abs(u-vec2(.5,.64));if(w.x<.15&&w.y<.075){c=vec3(.015,.02,.02);g=.95;h=.35;}
  c=mix(c*(.7+.5*n),vec3(.20,.085,.035)*(.5+fine),ru);g=mix(g,.1,ru);h+=ru*fine*.25;}
 else if(L==3){ /* golv: slitna plattor, blöta partier i blankheten */
  vec2 t=u*2.,id=floor(t);float e=edge(fract(t),.02),ch=mod(id.x+id.y,2.);
  c=mix(vec3(.17,.185,.18),vec3(.30,.31,.285),ch)*(.7+.6*fine);float we=smoothstep(.45,.7,n+.12*fine);c=mix(c,conc*.55,we*.8);
  float cr=smoothstep(.95,1.,rid(u+.13,vec2(3)))*smoothstep(.5,.62,fb(u+.9,vec2(4)));c*=(1.-.7*cr)*(.35+.65*e);h=e*.35-cr*.3+fine*.12-we*.12;
  float wet=smoothstep(.47,.68,fb(u+.55,vec2(3)));g=mix(.34,.93,wet);c*=mix(1.,.5,wet);h=mix(h,.2,wet*.85);}
 else if(L==4){ /* innertak */
  vec2 t=u*2.,id=floor(t);float e=edge(fract(t),.03);c=vec3(.30,.30,.28)*(.8+.35*fine);float st=smoothstep(.48,.66,n);c=mix(c,vec3(.15,.095,.045),st*.8);
  float ho=smoothstep(.72,.78,vn(u*70.,vec2(70)));c*=1.-.5*ho;c=mix(vec3(.12),c,e);h=mix(.8,.4-.2*ho,e);g=.08;if(h2(id+5.)<.3){c*=.18;h=.1;}}
 else if(L==5){ /* rostig metall */
  float ru=smoothstep(.47,.62,n+.15*fine);c=mix(vec3(.72)*(.85+.25*fine),vec3(.42,.19,.08)*(.45+fine),ru);h=.4+ru*fine*.4;g=mix(.62,.12,ru);}
 else if(L==6){ /* hud: senig och ådrig */
  float s=fb(u,vec2(13,11)),v=smoothstep(.82,.99,rid(u,vec2(4,5)));c=mix(vec3(.55,.5,.5),vec3(1.15,1.1,1.),s)*(.7+.6*n);c*=1.-.4*v;h=s*.42+v*.3+fine*.32;g=.30+.22*n2;}
 else if(L==7){ /* växt */
  float v=abs(fract(u.x*6.+.25*sin(u.y*12.566))-.5)*2.,ve=smoothstep(.8,1.,v);c=vec3(.62+.6*n)*(.75+.5*fine);float sp=smoothstep(.66,.72,vn(u*14.,vec2(14)));c=mix(c,c*vec3(1.6,.35,.4),sp*.7);c*=1.+.45*ve;h=.4+ve*.35+n2*.3;g=.55;}
 else if(L==8){ /* kött */
  float v=smoothstep(.75,.97,rid(u,vec2(6)));c=vec3(.6+.7*n)*(.8+.3*fine);c=mix(c,c*vec3(.55,.3,.5),v);h=n2*.7+v*.4;g=.86;}
 else if(L==9){c=vec3(.88+.24*fine);h=fine*.12;g=.4;}
 else if(L==10){ /* öga: avstånd från mitten = vinkel från pupillen */
  vec2 q=u-.5;float r=length(q)*2.,a=atan(q.y,q.x)/6.28318+.5;
  float ve=smoothstep(.86,.99,1.-abs(2.*fb(vec2(a+.03*sin(r*40.),r*.35),vec2(22,6))-1.)*2.2)*smoothstep(.27,.6,r);
  c=mix(vec3(.80,.74,.64),vec3(.62,.36,.28),smoothstep(.25,.8,r));c=mix(c,vec3(.42,.02,.03),ve*.9);g=.95;h=.3+ve*.2;
  float fi=fb(vec2(a,r*.6),vec2(60,4));vec3 ir=mix(vec3(.30,.42,.46),vec3(.66,.74,.72),fi);ir=mix(ir,vec3(.05,.08,.1),smoothstep(.20,.245,r));
  float ii=1.-smoothstep(.235,.255,r);c=mix(c,ir,ii);c=mix(c,vec3(.10,.12,.13),(1.-smoothstep(.085,.1,r)));c=mix(c,vec3(.72,.76,.74),ii*.38*smoothstep(.3,.7,n+.1));}
 else{ /* 11 tyg/gummi */ vec2 t=u*60.;float w=.5+.5*sin(t.x*6.283)*sin(t.y*6.283);c=vec3(.7+.3*w)*(.7+.6*n);h=w*.25+n2*.5;g=.16;}
 return h;}
void main(){vec3 c,d;float g,k,e=1./512.;float a=M(uv,c,g),x=M(uv+vec2(e,0),d,k),y=M(uv+vec2(0,e),d,k);
 vec3 n=normalize(vec3((a-x)*9.,(a-y)*9.,1.));oC=vec4(sqrt(clamp(c,0.,1.)),g);oN=vec4(n*.5+.5,a);}`;

const VS=`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec2 aU;layout(location=3)in vec4 aC;layout(location=4)in vec2 aM;
uniform mat4 VP;centroid out vec3 P,N;centroid out vec2 U;centroid out vec4 C;flat out vec2 K;void main(){P=aP;N=aN;U=aU;C=aC;K=aM;gl_Position=VP*vec4(aP,1);}`;
const FS=`centroid in vec3 P,N;centroid in vec2 U;centroid in vec4 C;flat in vec2 K;out vec4 o;
uniform highp sampler2DArray tA,tN;uniform sampler2D tL,tD;uniform highp sampler2DShadow tS;
uniform mat4 LV;uniform vec3 E,FP,FD;uniform vec4 FL;uniform vec3 PL[4];uniform vec4 PC[4];uniform vec4 PR;uniform vec3 MO[3];uniform float decal,hand;
/* FL: ficklampa, fasta lampor, trasiga lampor, dimma */
vec4 lm(vec2 p){vec4 t=texture(tL,p/27.);return vec4(t.rgb*t.rgb,t.a);}
float shadow(vec3 p){vec4 q=LV*vec4(p,1);vec3 s=q.xyz/q.w*.5+.5;if(q.w<.05)return 0.;s.z-=.0006;float r=0.;float a=6.28*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a))*(1.7/1024.);
 r+=texture(tS,vec3(s.xy+m*vec2(.3,.8),s.z));r+=texture(tS,vec3(s.xy+m*vec2(-.9,.2),s.z));r+=texture(tS,vec3(s.xy+m*vec2(.7,-.5),s.z));r+=texture(tS,vec3(s.xy+m*vec2(-.2,-.9),s.z));return r*.25;}
float spec(vec3 n,vec3 l,vec3 v,float g){vec3 h=normalize(l+v);float r=1.-g;r=max(.045,r*r);float a=r*r,d=max(dot(n,h),0.);d=d*d*(a-1.)+1.;return a/(d*d*12.6)*(.05+.95*pow(1.-max(dot(h,v),0.),5.))*4./max(.25,max(dot(n,v),.2)+max(dot(n,l),.2));}
void main(){
 vec3 V=E-P;float D=length(V);V/=D;vec3 G=normalize(N);if(dot(G,V)<-.2)G=-G;vec3 n=G,al;float g,A=1.,cav=1.;
 vec3 dx=dFdx(P),dy=dFdy(P);vec2 ux=dFdx(U),uy=dFdy(U);
 if(decal>.5){vec4 t=texture(tD,U);A=t.a*C.a;if(A<.01)discard;al=t.rgb*t.rgb/max(t.a,.01)*C.rgb;g=K.x;}
 else{vec4 t=texture(tA,vec3(U,K.x));al=t.rgb*t.rgb*C.rgb;g=clamp(t.a+C.a-.5,.02,.98);
  vec4 q=texture(tN,vec3(U,K.x));vec3 b=q.xyz*2.-1.;cav=.55+.45*smoothstep(.0,.5,q.a);
  vec3 a1=cross(dy,G),a2=cross(G,dx),T=a1*ux.x+a2*uy.x,B=a1*ux.y+a2*uy.y;float m=max(dot(T,T),dot(B,B));if(m>0.){m=inversesqrt(m);b.xy*=1./(1.+D*D*.035);n=normalize(T*m*b.x+B*m*b.y+G*b.z);}}
 if(K.y>1.5){float e=K.y>2.5?FL.z:FL.y;o=vec4(al*(.05+e*3.2)*exp(-D*FL.w*.5),1);return;}
 vec4 l=lm(P.xz+G.xz*.07);vec3 cool=vec3(.72,.92,.86),lc=cool*(l.r*FL.y+l.g*FL.z)+vec3(.12,1.,.42)*l.b*.55;
 float ao=mix(.25,1.,l.a);float hy=P.y/1.15;ao*=mix(.45,1.,smoothstep(0.,.14,hy)+step(.9,G.y)*(1.-smoothstep(0.,.14,hy)))*mix(.5,1.,smoothstep(1.,.88,hy)+step(G.y,-.9));
 float blob=1.;if(P.y<.05)for(int i=0;i<3;i++)blob*=mix(.12,1.,smoothstep(.05,MO[i].z,distance(P.xz,MO[i].xy)));ao*=blob*cav;
 float up=n.y*.42+.5;vec3 col=al*lc*up*ao*1.15+al*vec3(.010,.013,.017)*ao;
 /* taklampornas spegling i blöta golv */
 vec3 R=reflect(-V,n);if(R.y>.04&&g>.3){float t=(1.15-P.y)/R.y;if(t<7.){vec4 s=lm(P.xz+R.xz*t);float fr=.03+.97*pow(1.-max(dot(n,V),0.),5.);vec3 k=cool*(pow(s.r,2.5)*FL.y+pow(s.g,2.5)*FL.z)*3.+vec3(.12,1.,.42)*s.b*.6;col+=min(k,vec3(1.4))*fr*g*g*A*blob*.9*exp(-D*.12);}}
 /* ficklampa */
 vec3 X=FP-P;float d=length(X);X/=d;float cs=dot(-X,FD);
 if(hand<.5&&cs>.6){float an=acos(min(cs,1.));float co=smoothstep(.62,.30,an)*.55+smoothstep(.36,.05,an)*.75+.12*smoothstep(.03,.0,abs(an-.37));
  co*=smoothstep(.72,.6,an);float sh=shadow(P+G*.012);float at=FL.x*co*sh*.30/(.75+d*d*.16);vec3 w=vec3(1.,.9,.72);col+=al*w*max(dot(n,X),0.)*at*cav+w*spec(n,X,V,g)*max(dot(n,X),0.)*at*A;}
 col+=al*vec3(1.,.9,.75)*FL.x*.012*ao/(1.+D*D*.5);
 if(hand>.5){vec3 q=normalize(FD*-.35+vec3(0,1.,0));col+=al*vec3(.9,.95,1.)*max(dot(n,q)*.6+.4,0.)*.13+spec(n,q,V,g)*.10;vec3 q2=normalize(FD+vec3(0,.25,0));col+=al*vec3(1.,.8,.5)*max(dot(n,q2),0.)*.35*FL.x*.2;}
 for(int i=0;i<4;i++){vec3 q=PL[i]-P;float e=length(q);q/=e;float at=PC[i].a*pow(max(0.,1.-e/PR[i]),2.)/(.12+e*e*2.);col+=PC[i].rgb*at*(al*max(dot(n,q)*.8+.2,0.)+spec(n,q,V,g)*.5*A);}
 if(K.y>.001)col+=al*K.y*2.2;
 float f=exp(-D*FL.w);col=col*f;
 vec3 hz=vec3(.012,.017,.018)*(FL.y*.7+.3);float bm=pow(max(dot(-V,FD),0.),14.)*FL.x*.004;col+=(hz+vec3(1.,.9,.7)*bm)*(1.-f)*A*(1.-hand);
 o=vec4(min(col,vec3(5.))*(decal>.5?A:1.),A);}`;

const DVS=`uniform mat4 VP;uniform vec3 E,FD;uniform float T,S;out float a;float h(float n){return fract(sin(n)*43758.5453);}
void main(){float i=float(gl_VertexID);vec3 b=vec3(4.,1.1,4.),p=vec3(h(i),h(i+.31),h(i+.73))*b+vec3(sin(T*.21+i),sin(T*.13+i*2.)*.4-T*.012,cos(T*.17+i))*.18;p=mod(p-E,b)-b*.5+E;p.y=mod(p.y,1.1);
gl_Position=VP*vec4(p,1);vec3 d=p-E;float l=length(d);float c=smoothstep(.84,.98,dot(d/l,FD));a=c*smoothstep(.15,.6,l)*smoothstep(2.4,1.,l)*(.4+.6*h(i+9.))*step(-9.,p.x);gl_PointSize=clamp(S*(.0022+.003*h(i+4.))/l,1.,9.);}`;
const DFS=`in float a;out vec4 o;uniform float I;void main(){vec2 q=gl_PointCoord-.5;float r=smoothstep(.5,.1,length(q));o=vec4(vec3(1.,.9,.7)*a*r*I,0);}`;
const BFS=`in vec2 uv;out vec4 o;uniform sampler2D t;uniform vec2 d;uniform float th;void main(){vec3 s=vec3(0);if(th>0.){for(int i=0;i<4;i++){vec3 c=min(texture(t,uv+d*(vec2(i&1,i>>1)*2.-1.)).rgb,8.);s+=c*smoothstep(th*.5,th*1.6,max(c.r,max(c.g,c.b)))*.25;}}else{float w[5]=float[](.227,.194,.121,.054,.016);s=texture(t,uv).rgb*w[0];for(int i=1;i<5;i++)s+=(texture(t,uv+d*float(i)).rgb+texture(t,uv-d*float(i)).rgb)*w[i];}o=vec4(s,1);}`;
const CFS=`in vec2 uv;out vec4 o;uniform sampler2D t,b;uniform vec3 Q;/* tid, fara, sprint */
void main(){vec2 c=uv-.5;float r=dot(c,c);vec2 k=c*r*(.004+.014*Q.y+.02*Q.z);vec3 x=vec3(texture(t,uv+k).r,texture(t,uv).g,texture(t,uv-k).b);x+=texture(b,uv).rgb*.85;
x*=1.35;x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);x=pow(clamp(x,0.,1.),vec3(1./2.2));float l=dot(x,vec3(.3,.6,.1));x=mix(vec3(l),x,1.08);x=mix(x*vec3(.93,1.,1.02),x*vec3(1.05,1.,.95),l);
x*=1.-r*(1.05+.6*Q.y);x=mix(x,x*vec3(1.1,.45,.4),Q.y*smoothstep(.12,.5,r));
float n=fract(sin(dot(gl_FragCoord.xy+fract(Q.x)*91.,vec2(12.9898,78.233)))*43758.5453)-.5;x+=n*.032;o=vec4(x,1);}`;
const PT=program(FSQ,TEXFS),PS=program(VS,FS),PZ=program(`layout(location=0)in vec3 aP;uniform mat4 VP;void main(){gl_Position=VP*vec4(aP,1);}`,`void main(){}`),PD=program(DVS,DFS),PB=program(FSQ,BFS),PC=program(FSQ,CFS);


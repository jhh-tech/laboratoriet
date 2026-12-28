/* Materialtexturer och dekaler (blod, skyltar, sprickor). */
/* ---------- texturer ---------- */
const NL=12,TS=512,emptyVAO=gl.createVertexArray();
function arrTex(){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,10,gl.RGBA8,TS,TS,NL);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const x=gl.getExtension('EXT_texture_filter_anisotropic');if(x)gl.texParameterf(gl.TEXTURE_2D_ARRAY,x.TEXTURE_MAX_ANISOTROPY_EXT,4);return t}
const texA=arrTex(),texN=arrTex();
{const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.useProgram(PT.p);gl.bindVertexArray(emptyVAO);gl.viewport(0,0,TS,TS);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]);
for(let i=0;i<NL;i++){gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,texA,0,i);gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT1,texN,0,i);gl.uniform1i(PT.u.L,i);gl.drawArrays(gl.TRIANGLES,0,3)}
gl.deleteFramebuffer(f);for(const t of[texA,texN]){gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);gl.generateMipmap(gl.TEXTURE_2D_ARRAY)}}
function tex2(w,h,int,fmt,type,data,filter=gl.LINEAR){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,int,w,h,0,fmt,type,data);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,filter);for(const p of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);return t}

/* Dekaler: blod, sprickor, papper, skyltar. 4x4 rutor om 256 px */
const D={splat:0,splat2:1,hand:2,drips:3,crack:4,grime:5,paper:6,paper2:7,exit:8,sign:9,puddle:10,claw:11,goo:12,smear:13,right:14,left:15};
const texD=(()=>{const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');let sd=1;const R=()=>hash(sd++,7.7);
const cell=(i,f)=>{g.save();g.beginPath();g.rect(i%4*256+3,(i>>2)*256+3,250,250);g.clip();g.translate(i%4*256+128,(i>>2)*256+128);f();g.restore()};
const blob=(x,y,r,k=.35)=>{g.beginPath();for(let i=0;i<=26;i++){const a=i/26*TAU,q=r*(1-k/2+k*noise1((i%26)*.9+x*.7+y));g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill()};
const splat=()=>{g.fillStyle='rgba(74,5,5,.93)';blob(0,0,46);for(let i=0;i<60;i++){const a=R()*TAU,d=30+R()*R()*88,r=1.5+R()*9*(1-d/140);g.beginPath();g.ellipse(Math.cos(a)*d,Math.sin(a)*d,r*(1+R()*1.6),r,a,0,TAU);g.fill()}g.fillStyle='rgba(40,2,3,.8)';blob(5,6,28)};
cell(0,splat);cell(1,splat);
cell(2,()=>{g.fillStyle=g.strokeStyle='rgba(84,6,6,.88)';g.lineCap='round';blob(0,-10,25,.2);[[-30,-22,-46,-46],[-15,-34,-22,-82],[2,-36,3,-92],[18,-32,27,-80],[27,-4,52,-28]].forEach(p=>{g.lineWidth=13;g.beginPath();g.moveTo(p[0]*.7,p[1]*.7);g.lineTo(p[2],p[3]);g.stroke()});for(let i=0;i<9;i++){g.lineWidth=2+R()*5;const x=-26+i*6.5;g.globalAlpha=.75;g.beginPath();g.moveTo(x,5);g.lineTo(x+R()*6-3,40+R()*78);g.stroke()}});
cell(3,()=>{g.strokeStyle=g.fillStyle='rgba(76,5,5,.92)';g.lineCap='round';for(let i=0;i<17;i++){const x=-98+i*12+R()*6,l=30+R()*170;g.lineWidth=2+R()*7;g.beginPath();g.moveTo(x,-112);g.lineTo(x+R()*4,-112+l);g.stroke();g.beginPath();g.arc(x+2,-112+l,g.lineWidth*.75,0,TAU);g.fill()}g.fillRect(-104,-122,206,14)});
cell(4,()=>{g.lineCap='round';const br=(x,y,a,l,w)=>{for(let i=0;i<l;i++){const nx=x+Math.cos(a)*9,ny=y+Math.sin(a)*9;g.strokeStyle='rgba(4,4,4,.9)';g.lineWidth=w*(1-i/l)+.6;g.beginPath();g.moveTo(x,y);g.lineTo(nx,ny);g.stroke();x=nx;y=ny;a+=(R()-.5)*1.1;if(w>1.5&&R()<.22)br(x,y,a+(R()-.5)*2,l*.55|0,w*.6)}};for(let i=0;i<5;i++)br(0,0,i*1.25+R(),13,4.5)});
cell(5,()=>{for(let i=0;i<70;i++){const x=(R()-.5)*170,y=(R()-.5)*170,r=14+R()*34,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(14,11,7,.2)');q.addColorStop(1,'rgba(14,11,7,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}});
const paper=b=>()=>{g.fillStyle='#8f866c';g.fillRect(-84,-116,168,232);g.fillStyle='rgba(70,50,20,.35)';blob(50,70,34);g.fillStyle='#2b2a28';for(let i=0;i<16;i++)g.fillRect(-68,-92+i*12,(b&&i>8?60:90)+R()*46,3);if(b){g.strokeStyle='#5d1010';g.lineWidth=5;g.beginPath();g.arc(28,52,27,0,TAU);g.stroke();g.fillStyle='rgba(84,6,6,.9)';blob(-40,60,24)}else{g.fillStyle='#38424a';g.fillRect(-66,42,58,52)}};
cell(6,paper(0));cell(7,paper(1));
/* skyltar: pil ner på själva dörren, höger/vänster på vägvisarna */
const exitSign=d=>()=>{g.fillStyle='#06461f';g.fillRect(-124,-62,248,124);g.fillStyle='#d8ffe6';g.font='bold 50px Arial,sans-serif';g.textAlign='center';g.fillText('UTGÅNG',0,-6);g.lineWidth=10;g.strokeStyle='#d8ffe6';g.beginPath();if(d){g.moveTo(-52*d,31);g.lineTo(46*d,31);g.moveTo(26*d,12);g.lineTo(50*d,31);g.lineTo(26*d,50)}else{g.moveTo(0,8);g.lineTo(0,48);g.moveTo(-22,28);g.lineTo(0,51);g.lineTo(22,28)}g.stroke()};
cell(8,exitSign(0));cell(14,exitSign(1));cell(15,exitSign(-1));
cell(9,()=>{g.fillStyle='#94700a';g.fillRect(-92,-112,184,224);g.fillStyle='#0b0b0a';g.beginPath();g.moveTo(0,-92);g.lineTo(72,30);g.lineTo(-72,30);g.fill();g.fillStyle='#94700a';g.font='bold 92px Arial';g.textAlign='center';g.fillText('!',0,18);g.fillStyle='#0b0b0a';g.font='bold 42px Arial';g.fillText('FARA',0,76);g.font='bold 15px Arial';g.fillText('BIOLOGISK SMITTA',0,99);g.fillStyle='rgba(20,12,5,.45)';blob(-60,-70,36);blob(55,85,30)});
cell(10,()=>{g.fillStyle='rgba(9,12,12,.86)';blob(0,0,104,.45)});
cell(11,()=>{g.lineCap='round';for(let i=0;i<4;i++){const x=-54+i*34;for(let k=0;k<26;k++){g.lineWidth=1+7*Math.sin(k/26*Math.PI);g.strokeStyle='rgba(5,4,4,.92)';g.beginPath();g.moveTo(x+k*1.5,-104+k*8+i*5);g.lineTo(x+k*1.5+2,-95+k*8+i*5);g.stroke()}}});
cell(12,()=>{g.fillStyle='rgba(60,190,70,.85)';blob(0,0,78,.6);for(let i=0;i<14;i++){const a=R()*TAU,d=80+R()*30;blob(Math.cos(a)*d,Math.sin(a)*d,3+R()*8)}});
cell(13,()=>{g.lineCap='round';for(let i=0;i<26;i++){g.strokeStyle=`rgba(70,4,5,${.35+R()*.5})`;g.lineWidth=2+R()*8;const x=(R()-.5)*76;g.beginPath();g.moveTo(x,-116);g.quadraticCurveTo(x+R()*30-15,0,x+R()*24-12,40+R()*76);g.stroke()}});
gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LOD,4);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);return t})();


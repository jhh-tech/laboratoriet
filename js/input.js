/* Tangentbord, mus och pekskärm. */
const keys={};let stick={x:0,y:0},turn=0,touches={};
function bindEvents(){
addEventListener('keydown',e=>{keys[e.code]=1;if(e.code.startsWith('Arrow'))e.preventDefault();if(e.code==='Space'){e.preventDefault();if(!e.repeat)fire()}});
addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
addEventListener('resize',()=>{resizeCanvas();if(player)setDir()});
let drag=null;
canvas.addEventListener('pointerdown',e=>{if(document.pointerLockElement){fire();return}drag={id:e.pointerId,x:e.clientX};canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(drag&&drag.id===e.pointerId){turn+=(e.clientX-drag.x)*.009;drag.x=e.clientX}});
for(const n of['pointerup','pointercancel'])canvas.addEventListener(n,()=>drag=null);
canvas.addEventListener('dblclick',()=>canvas.requestPointerLock&&canvas.requestPointerLock());
addEventListener('mousemove',e=>{if(document.pointerLockElement)turn+=e.movementX*.003});
document.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys[k]=1});for(const n of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,()=>keys[k]=0)});
addEventListener('contextmenu',e=>e.preventDefault());
$('mute').onclick=()=>{muted=!muted;$('mute').className='ui'+(muted?' off':'');if(AC)master.gain.value=muted?0:.8};
document.addEventListener('visibilitychange',()=>AC&&(document.hidden?AC.suspend():AC.resume()));
$('fire').addEventListener('pointerdown',e=>{e.preventDefault();fire()});
document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>start(+b.dataset.l))}

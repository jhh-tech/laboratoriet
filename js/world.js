/* Karta, svårighetsgrader, speltillstånd och utplacering av föremål och monster. */
let monsters=[],items=[],debris=[],emptyCells=[];
const DOORS=[];
window.addEventListener('error',ev=>{const b=document.getElementById('error-banner');b.style.display='block';b.textContent='Ett fel uppstod: '+(ev.message||'Okänt fel')});
const N=27,MAP=Array.from({length:N},()=>Array(N).fill(1));
function carve(x,y,w,h){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)MAP[j][i]=0}
for(const k of[1,7,13,19,25]){carve(1,k,25,1);carve(k,1,1,25)}
/* öppna salar */
[[8,8,5,5],[14,14,5,5],[20,2,5,5],[2,20,5,5]].forEach(r=>carve(...r));
[[10,1],[1,10],[7,16],[16,7],[19,4],[22,13],[13,22],[4,19],[25,16]].forEach(([x,y])=>MAP[y][x]=1);
[[4,4],[16,4],[10,10],[22,11],[16,16],[22,22]].forEach(([x,y])=>MAP[y][x]=2);
/* återvändsgränder: rum med bara en dörröppning. [blockets hörn x,y, dörr x,y] */
[[2,2,4,6],[14,2,14,4],[8,2,8,4],[20,8,20,10],[2,14,4,14],[8,14,10,18],[14,20,16,20],[20,20,20,22]].forEach(([x,y,dx,dy])=>{DOORS.push([dx,dy]);carve(x+1,y+1,3,3);MAP[dy][dx]=0});
/* blindgångar in i de massiva blocken */
[[8,23,1,-1],[6,10,-1,0],[14,8,0,1],[20,16,1,0]].forEach(([x,y,a,b])=>{for(let i=0;i<3;i++)MAP[y+b*i][x+a*i]=0});
MAP[21][10]=1;MAP[22][9]=1;
for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(MAP[y][x]===1&&((x>13)!==(y>13)))MAP[y][x]=2;
let door=null;
function placeExit(){if(door)MAP[door.y][door.x]=door.was;const l=[];const C=[1,7,13,19,25],op=(x,y)=>MAP[y]?.[x]===0;for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++)if(MAP[y][x]&&Math.hypot(x-1,y-1)>12&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const X=x+a,Y=y+b;return op(X,Y)&&(a?C.includes(X)&&op(X,Y-1)&&op(X,Y+1):C.includes(Y)&&op(X-1,Y)&&op(X+1,Y))}))l.push({x,y,was:MAP[y][x]});door=l[Math.random()*l.length|0];MAP[door.y][door.x]=3}
const LEVELS=[{fogDist:15,darkness:.35,speed:.75,sleep:13,dart:4},{fogDist:12,darkness:.55,speed:1,sleep:10,dart:3},{fogDist:9,darkness:.75,speed:1.3,sleep:8,dart:3},{fogDist:7,darkness:.95,speed:1.65,sleep:6,dart:2}];
const canvas=document.getElementById('game'),mctx=document.getElementById('map').getContext('2d');
const $=id=>document.getElementById(id);
let renderW=480,renderH=360,zBuffer=[],cfg=LEVELS[1],player,state='menu',ammo=0,boost=0,noise=0,recoil=0,hasKey=false,bob=0,flash=0,note='',noteT=0,lastTime=0,moving=false;
const solid=(x,y)=>!MAP[y]||MAP[y][x]!==0;
function free(x,y,r){return !solid((x-r)|0,(y-r)|0)&&!solid((x+r)|0,(y-r)|0)&&!solid((x-r)|0,(y+r)|0)&&!solid((x+r)|0,(y+r)|0)}
function buildEmptyCells(){emptyCells=[];MAP.forEach((r,y)=>r.forEach((t,x)=>{if(!t)emptyCells.push({x:x+.5,y:y+.5})}))}
function pickRandomCell(used){const d=(c)=>Math.hypot(c.x-1.5,c.y-1.5);const l=emptyCells.filter(c=>d(c)>6&&!used.some(u=>Math.hypot(u.x-c.x,u.y-c.y)<3));const c=l[Math.random()*l.length|0]||emptyCells[emptyCells.length-1];used.push(c);return c}
function spawnEntities(){
const used=[];
const k=pickRandomCell(used);items=[{kind:'key',x:k.x,y:k.y,taken:false}];
for(let i=0;i<5;i++){const c=pickRandomCell(used);items.push({kind:'ammo',x:c.x,y:c.y,taken:false})}
for(let i=0;i<4;i++){const c=pickRandomCell(used);items.push({kind:'drink',x:c.x,y:c.y,taken:false})}
const pPlant=pickRandomCell(used),pTall=pickRandomCell(used),pEye=pickRandomCell(used);
monsters=[{type:'plant',name:'Jätteväxten',x:pPlant.x,y:pPlant.y,speedMul:.6,sleepTimer:0},{type:'tall',name:'Den ansiktslösa',x:pTall.x,y:pTall.y,speedMul:1.3,sleepTimer:0},{type:'eye',name:'Blinda jätteögat',x:pEye.x,y:pEye.y,speedMul:.58,sleepTimer:0}];
const types=['glass','chair','beaker','papers','monitor','cables','puddle'];debris=[];
for(const c of emptyCells)if(Math.random()<.45)debris.push({kind:types[Math.random()*types.length|0],x:c.x+(Math.random()-.5)*.55,y:c.y+(Math.random()-.5)*.55,seed:Math.random()*10})}

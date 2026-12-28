/* Minikarta, spelloop och uppstart. Laddas efter allt annat. */
const seen=new Set();
function drawMap(){const c=104/N;mctx.clearRect(0,0,104,104);for(let y=(player.y|0)-2;y<=(player.y|0)+2;y++)for(let x=(player.x|0)-2;x<=(player.x|0)+2;x++)if(MAP[y]?.[x]!==undefined)seen.add(x+','+y);
for(const k of seen){const[x,y]=k.split(',').map(Number),t=MAP[y][x];mctx.fillStyle=t===3?'#37d67a':t?'rgba(150,170,165,.55)':'rgba(10,14,14,.7)';mctx.fillRect(x*c,y*c,c+.5,c+.5)}
const kn=keyNear();if(kn){mctx.fillStyle='#ffc44d';mctx.beginPath();mctx.arc(kn.k.x*c,kn.k.y*c,3.5+1.5*Math.sin(performance.now()/200),0,7);mctx.fill()}if(hasKey){mctx.fillStyle='#37d67a';mctx.beginPath();mctx.arc((door.x+.5)*c,(door.y+.5)*c,4+1.5*Math.sin(performance.now()/250),0,7);mctx.fill()}mctx.fillStyle='#ffe3a8';mctx.beginPath();mctx.arc(player.x*c,player.y*c,3,0,7);mctx.fill();mctx.strokeStyle='#ffe3a8';mctx.beginPath();mctx.moveTo(player.x*c,player.y*c);mctx.lineTo((player.x+player.dirX)*c,(player.y+player.dirY)*c);mctx.stroke()}
function loop(now){const raw=now-lastTime,dt=Math.min(.05,raw/1000);lastTime=now;
if(state==='play'){update(dt);if(state==='play'){audioUpdate(dt);lampUpdate(dt)}noteT-=dt;flash-=dt}
else if(state==='menu')lampUpdate(dt);
renderScene(now/1000,dt);autoQuality(raw);
if(state!=='menu'){drawMap();$('nA').textContent=ammo;$('hK').className=hasKey?'on':'';$('hB').style.display=boost>0?'':'none';$('nB').textContent=Math.ceil(boost);$('note').textContent=note;$('note').style.opacity=state==='play'?clamp(noteT*2):0}
requestAnimationFrame(loop)}
/* startskärm: kameran står i korridoren med den ansiktslösa framför sig */
player={x:1.5,y:1.5,a:0,dirX:1,dirY:0,planeX:0,planeY:.66};buildEmptyCells();placeExit();spawnEntities();monsters=monsters.filter(m=>m.type==='tall');Object.assign(monsters[0],{x:4.1,y:1.62,face:Math.PI});items=[];
buildWorld();resizeCanvas();setDir();bindEvents();lastTime=performance.now();requestAnimationFrame(loop);

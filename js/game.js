/* Start/slut, monstrens vägsökning och väggkollision, skott, och update() som körs varje bildruta. */
function start(l){audioStart();placeExit();fa=null;lamp=1;lampT=4;lampBurst=0;cfg=LEVELS[l];player={x:1.5,y:1.5,a:0,dirX:1,dirY:0,planeX:0,planeY:.66};ammo=0;boost=0;noise=0;seen.clear();hasKey=false;spawnEntities();buildWorld();setDir();state='play';document.body.className='play';$('overlay').style.display='none';say('Hitta nyckeln!')}
function end(t,m){state='end';document.body.className='';$('title').textContent=t;$('msg').textContent=m;$('overlay').style.display='flex'}
function say(t){note=t;noteT=2.5}
function setDir(){const f=Math.min(.9,Math.max(.42,.55*renderW/renderH));player.dirX=Math.cos(player.a);player.dirY=Math.sin(player.a);player.planeX=-player.dirY*f;player.planeY=player.dirX*f}
function sees(a,b){const d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.ceil(d*8);for(let i=1;i<n;i++)if(solid((a.x+(b.x-a.x)*i/n)|0,(a.y+(b.y-a.y)*i/n)|0))return false;return true}
/* visa monstret på lite avstånd när du blir tagen, men aldrig inne i en vägg */
function stepBack(m){for(let q=1.15;q>.5;q-=.05){const x=player.x+Math.cos(player.a)*q,y=player.y+Math.sin(player.a)*q;if(free(x,y,.25)&&sees({x,y},player)){m.x=x;m.y=y;break}}pushOut(m)}
const BODY={plant:.40,eye:.36,tall:.26};
/* skjut ut en rund kropp ur alla väggrutor den överlappar */
function pushOut(m){const r=BODY[m.type];for(let p=0;p<3;p++)for(let y=(m.y|0)-1;y<=(m.y|0)+1;y++)for(let x=(m.x|0)-1;x<=(m.x|0)+1;x++){if(!solid(x,y))continue;const qx=Math.max(x,Math.min(x+1,m.x)),qy=Math.max(y,Math.min(y+1,m.y)),dx=m.x-qx,dy=m.y-qy,d=Math.hypot(dx,dy);if(d>0&&d<r){m.x=qx+dx/d*r;m.y=qy+dy/d*r}}}
function nextStep(m,tx,ty){const s=(m.x|0)+','+(m.y|0),k=s+'>'+(tx|0)+','+(ty|0);if(m.pk===k)return m.pv;m.pk=k;const q=[[tx|0,ty|0]],seen={[q[0]]:1};
for(let i=0;i<q.length;i++){const[x,y]=q[i];for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=[x+dx,y+dy];if(solid(...n)||seen[n])continue;seen[n]=1;if(''+n===s)return m.pv={x:x+.5,y:y+.5};q.push(n)}}
return m.pv={x:(m.x|0)+.5,y:(m.y|0)+.5}}
function fire(){if(state!=='play')return;if(ammo<1){say('Inget sövvapen laddat. Leta!');return}ammo--;flash=.18;recoil=.25;noise=1.2;sfx.shot();
let best=null,bd=99;for(const m of monsters){const dx=m.x-player.x,dy=m.y-player.y,d=Math.hypot(dx,dy);const ang=Math.abs(Math.atan2(Math.sin(Math.atan2(dy,dx)-player.a),Math.cos(Math.atan2(dy,dx)-player.a)));if(m.sleepTimer<=0&&d<bd&&d<9&&ang<Math.atan(.35/d)+.06&&sees(player,m)){best=m;bd=d}}
if(best){best.sleepTimer=cfg.sleep;sfx.sleep();say(best.name+' somnade!')}else say('Miss!')}
function update(dt){
player.a+=turn+((keys.KeyE?1:0)-(keys.KeyQ?1:0))*2.4*dt;turn=0;setDir();
let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0),s=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0);
const len=Math.hypot(f,s);if(len>1){f/=len;s/=len}moving=len>.15;
boost-=dt;noise-=dt;recoil=Math.max(0,recoil-dt);const v=(boost>0?3.6:2.3)*dt,mx=(player.dirX*f-player.dirY*s)*v,my=(player.dirY*f+player.dirX*s)*v;
if(free(player.x+mx,player.y,.24))player.x+=mx;if(free(player.x,player.y+my,.24))player.y+=my;if(moving)bob+=dt*9;
for(const it of items)if(!it.taken&&Math.hypot(it.x-player.x,it.y-player.y)<.55){it.taken=true;sfx[it.kind]();if(it.kind==='key'){hasKey=true;say('Nyckeln! Följ de gröna skyltarna.')}else if(it.kind==='ammo'){ammo+=cfg.dart;say('Sövvapen! +'+cfg.dart+' pilar')}else{boost=8;say('Fartdryck! Spring!')}}
if(Math.hypot(player.x-door.x-.5,player.y-door.y-.5)<.95){if(hasKey)return sfx.win(),end('Du klarade dig!','Du tog dig ut ur labbet.');if(noteT<=0)say('Låst. Du behöver nyckeln.')}
for(const m of monsters){if(m.sleepTimer>0){m.sleepTimer-=dt;continue}
const d=Math.hypot(m.x-player.x,m.y-player.y);if(d<(m.type==='plant'?.75:.5)&&sees(m,player))return player.a=Math.atan2(m.y-player.y,m.x-player.x),m.face=m.fa=player.a+Math.PI,stepBack(m),setDir(),sfx.death(),end('Fångad!',m.name+' tog dig.');
const aware=m.type==='eye'?(noise>0&&d<14)||(moving&&d<(boost>0?11:7)):(sees(m,player)&&d<9)||d<2.5;
if(aware)m.target={x:player.x,y:player.y};
if(!m.target||Math.hypot(m.target.x-m.x,m.target.y-m.y)<.2){const c=emptyCells[Math.random()*emptyCells.length|0];m.target={x:c.x,y:c.y}}
m.target.type=m.type;pushOut(m.target);const ox=m.x,oy=m.y,same=(m.x|0)===(m.target.x|0)&&(m.y|0)===(m.target.y|0),n=same?m.target:nextStep(m,m.target.x,m.target.y);
const dx=n.x-m.x,dy=n.y-m.y,l=Math.hypot(dx,dy)||1,st=Math.min(l,cfg.speed*m.speedMul*(aware?1:.55)*dt);m.x+=dx/l*st;m.y+=dy/l*st;pushOut(m);m.stuck=Math.hypot(m.x-ox,m.y-oy)<st*.2?(m.stuck||0)+dt:0;if(m.stuck>.6){m.target=null;m.stuck=0}if(l>.01)m.face=Math.atan2(dy,dx)}}

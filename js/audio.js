/* All musik och alla ljud skapas med Web Audio. Inga ljudfiler. */
/* Ljud och musik, syntetiserat med Web Audio */
let AC=null,master,nbuf,muted=false,beatT=0,noteT2=0,growlT=1,stepT=0;
function audioStart(){try{if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();const comp=AC.createDynamicsCompressor();comp.connect(AC.destination);master=AC.createGain();master.gain.value=muted?0:.8;master.connect(comp);
nbuf=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
/* mörk bakgrundsmatta: två ostämda bastoner, ett dissonant kör-ljud och vind */
[[55,'sawtooth',.07],[55.7,'sawtooth',.07],[77.8,'triangle',.05],[233,'sine',.012],[247,'sine',.012]].forEach(([f,type,v],i)=>{const o=AC.createOscillator(),lp=AC.createBiquadFilter(),g=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain();o.type=type;o.frequency.value=f;lp.type='lowpass';lp.frequency.value=420;g.gain.value=v;l.frequency.value=.05+i*.023;lg.gain.value=v*.8;l.connect(lg);lg.connect(g.gain);o.connect(lp);lp.connect(g);g.connect(master);o.start();l.start()});
const w=AC.createBufferSource(),bp=AC.createBiquadFilter(),g=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain();w.buffer=nbuf;w.loop=true;bp.type='bandpass';bp.frequency.value=350;bp.Q.value=4;g.gain.value=.05;l.frequency.value=.07;lg.gain.value=200;l.connect(lg);lg.connect(bp.frequency);w.connect(bp);bp.connect(g);g.connect(master);w.start();l.start()}
AC.resume()}catch(e){AC=null}}
function out(vol,dur,pan=0,at=0,att=.01){const g=AC.createGain(),t=AC.currentTime+at;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.001,vol),t+att);g.gain.exponentialRampToValueAtTime(.0001,t+dur);if(AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(master)}else g.connect(master);return[g,t]}
function tone(type,f0,f1,dur,vol,pan,at,att){if(!AC)return;const[g,t]=out(vol,dur,pan,at,att),o=AC.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);o.connect(g);o.start(t);o.stop(t+dur+.05)}
function hiss(f0,f1,dur,vol,pan,at,att){if(!AC)return;const[g,t]=out(vol,dur,pan,at,att),n=AC.createBufferSource(),bp=AC.createBiquadFilter();n.buffer=nbuf;bp.type='bandpass';bp.Q.value=2;bp.frequency.setValueAtTime(f0,t);bp.frequency.exponentialRampToValueAtTime(f1,t+dur);n.connect(bp);bp.connect(g);n.start(t);n.stop(t+dur+.05)}
function growl(type,v,pan){if(type==='tall'){hiss(3500,900,.9,v*.5,pan,0,.3);for(let i=0;i<5;i++)tone('square',900-i*90,300,.05,v*.25,pan,i*.09)}
else if(type==='plant'){tone('sawtooth',95,45,1.1,v*.8,pan,0,.15);tone('sawtooth',101,47,1.1,v*.6,pan,0,.15);hiss(600,200,.25,v,pan,.8)}
else{tone('sine',320,110,1.3,v*.6,pan,0,.4);tone('sine',337,104,1.3,v*.6,pan,0,.4);hiss(900,250,.5,v*.6,pan,.2)}}
const sfx={shot(){hiss(2500,300,.25,.7);tone('square',220,60,.15,.3)},sleep(){tone('sine',500,90,.9,.3)},ammo(){tone('square',330,330,.08,.2);tone('square',494,494,.12,.2,0,.09)},drink(){for(let i=0;i<4;i++)tone('sine',250+i*90,500+i*120,.12,.25,0,i*.1)},
key(){[660,880,1320].forEach((f,i)=>tone('triangle',f,f,.5,.3,0,i*.12))},death(){tone('sawtooth',900,70,1.4,.7);tone('square',950,60,1.4,.4);hiss(2000,120,1.6,1)},win(){[262,330,392,523].forEach((f,i)=>tone('triangle',f,f,.9,.3,0,i*.18))}};
let lamp=1,lampT=4,lampBurst=0,lampStep=0;
function lampUpdate(dt){lampT-=dt;if(lampT<=0&&lampBurst<=0){lampBurst=.5+Math.random()*1.3;lampT=3+Math.random()*8;lampStep=0}
if(lampBurst>0){lampBurst-=dt;lampStep-=dt;if(lampStep<=0){lampStep=.16+Math.random()*.25;lamp=lamp<.8?1:[.12,.35,.55][Math.random()*3|0];if(lamp<.8){hiss(4000,2500,.09,.12);tone('square',100,100,.12,.05)}}if(lampBurst<=0)lamp=1}}
const KEYR=[11,8,6,4];let chimeT=0;
const keyNear=()=>{const k=items.find(i=>i.kind==='key'&&!i.taken);if(!k)return null;const d=Math.hypot(k.x-player.x,k.y-player.y);return d<(KEYR[LEVELS.indexOf(cfg)]||8)?{k,d}:null};
function chime(dt){chimeT-=dt;if(chimeT>0)return;const n=keyNear();if(!n)return;chimeT=.7+n.d*.16;const v=.05+.17*Math.max(0,1-n.d/11),p=Math.max(-1,Math.min(1,((n.k.y-player.y)*player.dirX-(n.k.x-player.x)*player.dirY)/(n.d||1)));[2093,2637,3136].forEach((f,i)=>tone('sine',f,f*.995,.55,v,p,i*.07))}
function audioUpdate(dt){if(!AC)return;chime(dt);let near=99;for(const m of monsters)if(m.sleepTimer<=0)near=Math.min(near,Math.hypot(m.x-player.x,m.y-player.y));
beatT-=dt;if(near<8&&beatT<=0){const k=1-near/8;beatT=1.2-.85*k;tone('sine',75,40,.18,.3+.6*k);tone('sine',65,35,.18,.2+.5*k,0,.17)}
noteT2-=dt;if(noteT2<=0){noteT2=1.6+Math.random()*2.4;const f=[440,466,523,622,659,311][Math.random()*6|0];tone('sine',f,f*.99,2.6,.07,Math.random()*2-1);tone('triangle',f*2.01,f*2,1.8,.025)}
growlT-=dt;if(growlT<=0){growlT=.8+Math.random()*1.8;const l=monsters.filter(m=>m.sleepTimer<=0&&Math.hypot(m.x-player.x,m.y-player.y)<12);const m=l[Math.random()*l.length|0];if(m){const dx=m.x-player.x,dy=m.y-player.y,d=Math.hypot(dx,dy);growl(m.type,.6*(1-d/13),Math.max(-1,Math.min(1,(dy*player.dirX-dx*player.dirY)/(d||1))))}}
stepT-=dt;if(moving&&stepT<=0){stepT=boost>0?.26:.42;hiss(300,120,.12,.25)}}

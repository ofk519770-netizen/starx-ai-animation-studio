const W=1080,H=1920,$=id=>document.getElementById(id);
const stage=$('stage'),c2=stage.getContext('2d'),statusEl=$('status');
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setSize(W,H,false);renderer.setPixelRatio(1);
const scene=new THREE.Scene();scene.background=new THREE.Color(0xbfe3ff);
const camera=new THREE.PerspectiveCamera(50,W/H,.1,100);
scene.add(new THREE.HemisphereLight(0xffffff,0x887766,.85));
const sun=new THREE.DirectionalLight(0xffffff,.6);sun.position.set(5,10,8);scene.add(sun);
const props=buildHouse(scene),chars={};
for(const id in DEFS){chars[id]=new Character(id,DEFS[id]);scene.add(chars[id].g)}
const world={cam:'wide',sub:null,title:null};
const SHOTS={wide:{p:[1,3.8,17],l:[1,1.5,0]},kitchen:{p:[3.4,2.3,8],l:[3.4,1.3,0]},living:{p:[-4,2.3,8],l:[-4,1.3,0]}};
function shotOf(s,t){const[k,id]=s.split(':');if(SHOTS[k])return SHOTS[k];
 const c=chars[id].g.position,h=chars[id].def.h,sw=Math.sin(t*.5)*.15;
 return k==='close'?{p:[c.x+sw,1.85*h,c.z+3.4],l:[c.x,1.8*h,c.z]}:{p:[c.x+sw,1.8,c.z+6],l:[c.x,1.3,c.z]}}
const curP=new THREE.Vector3(1,3.8,17),curL=new THREE.Vector3(1,1.5,0);let T=0,runId=0,playing=false,startMs=0,rec=null;
function snapCam(){const s=shotOf(world.cam,T);curP.set(...s.p);curL.set(...s.l)}
function resetWorld(){for(const id in chars)chars[id].reset();props.chicken.visible=true;props.bones.visible=false;world.sub=null;world.title=null;world.cam='wide';snapCam()}
const wait=s=>new Promise(r=>setTimeout(r,s*1000));
function speak(id,text){return new Promise(res=>{const est=text.length*65+700;
 if(!$('tts').checked||!('speechSynthesis' in window))return setTimeout(res,est);
 const u=new SpeechSynthesisUtterance(text);u.lang='id-ID';
 const v=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().replace('_','-').startsWith('id'));if(v)u.voice=v;
 u.pitch=DEFS[id].pitch;u.rate=1.05;const t0=Date.now();let done=false,to;
 const fin=()=>{if(done)return;done=true;clearTimeout(to);setTimeout(res,Math.max(0,est*.5-(Date.now()-t0)))};
 u.onend=fin;u.onerror=fin;to=setTimeout(fin,est*2+2000);speechSynthesis.cancel();speechSynthesis.speak(u)})}
async function exec(s,id){
 if(s.cam){world.cam=s.cam;if(s.cut)snapCam()}
 if(s.sfx)Audio3.sfx(s.sfx);
 if(s.prop)props[s.prop[0]].visible=s.prop[1];
 if(s.show)chars[s.show[0]].g.visible=s.show[1];
 if(s.emo)chars[s.emo[0]].setEmo(s.emo[1]);
 if(s.act)chars[s.act[0]].doAct(s.act[1]);
 if(s.title){world.title=s.title;await wait(s.t||2);world.title=null}
 if(s.move){const p=chars[s.move[0]].moveTo(s.move[1],s.move[2]);if(!s.nowait)await p}
 if(s.say){const[who,txt,emo]=s.say,c=chars[who];c.setEmo(emo||'neutral');c.speaking=true;
  world.sub={name:c.def.name,text:txt,color:c.def.tag};await speak(who,txt);
  if(id===runId){c.speaking=false;world.sub=null;await wait(.25)}}
 if(s.wait)await wait(s.wait)}
async function play(){
 const id=++runId;playing=true;resetWorld();Audio3.startMusic();startMs=Date.now();
 for(const s of EPISODE.steps){if(id!==runId)return false;await exec(s,id)}
 if(id===runId){playing=false;Audio3.stopMusic();world.sub=null;
  statusEl.textContent=`Selesai (${((Date.now()-startMs)/1000).toFixed(1)} dtk)`;return true}return false}
function stopAll(){runId++;playing=false;speechSynthesis&&speechSynthesis.cancel();Audio3.stopMusic();
 for(const k in chars)chars[k].speaking=false;world.sub=null;if(rec&&rec.state!=='inactive')rec.stop()}
async function record(){
 Audio3.init();const vs=stage.captureStream(30);
 const ms=new MediaStream([...vs.getVideoTracks(),...Audio3.rec.stream.getAudioTracks()]);
 const mime=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm'].find(m=>MediaRecorder.isTypeSupported(m));
 if(!mime){statusEl.textContent='Browser tidak mendukung MediaRecorder.';return}
 const chunks=[];rec=new MediaRecorder(ms,{mimeType:mime,videoBitsPerSecond:8e6});
 rec.ondataavailable=e=>e.data.size&&chunks.push(e.data);
 rec.onstop=()=>{const ext=mime.includes('mp4')?'mp4':'webm';const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(chunks,{type:mime}));a.download='kacaurus-eps1.'+ext;a.click();
  statusEl.textContent='Tersimpan: kacaurus-eps1.'+ext+(ext==='webm'?' (browser ini hanya WebM; lihat README untuk konversi MP4)':'')};
 rec.start(500);const ok=await play();if(ok)setTimeout(()=>rec.state!=='inactive'&&rec.stop(),700)}
// ---- render 2D: 3D + subtitle + judul (agar ikut terekam) ----
function wrap(text,maxW){const L=[];let l='';for(const w of text.split(' ')){const t=l?l+' '+w:w;if(c2.measureText(t).width>maxW&&l){L.push(l);l=w}else l=t}L.push(l);return L}
function rrect(x,y,w,h,r){c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.fill()}
function compose(){
 c2.drawImage(renderer.domElement,0,0,W,H);c2.textAlign='center';
 if(world.sub){c2.font='bold 56px sans-serif';const L=wrap(world.sub.text,900),bh=L.length*70+120,top=1740-bh;
  c2.fillStyle='rgba(0,0,0,.65)';rrect(60,top,960,bh,36);
  c2.font='bold 46px sans-serif';c2.fillStyle=world.sub.color;c2.fillText(world.sub.name,540,top+68);
  c2.font='bold 56px sans-serif';c2.fillStyle='#fff';L.forEach((l,i)=>c2.fillText(l,540,top+130+i*70))}
 if(world.title){c2.fillStyle='rgba(0,0,0,.55)';c2.fillRect(0,0,W,H);c2.fillStyle='#ffd23f';c2.font='bold 96px sans-serif';
  world.title.split('\n').forEach((l,i)=>c2.fillText(l,540,860+i*120))}}
const clock=new THREE.Clock();
function frame(){requestAnimationFrame(frame);const dt=Math.min(clock.getDelta(),.05);T+=dt;
 for(const k in chars)chars[k].update(T,dt);
 const s=shotOf(world.cam,T),k=1-Math.exp(-dt*3);
 curP.lerp(new THREE.Vector3(...s.p),k);curL.lerp(new THREE.Vector3(...s.l),k);
 camera.position.copy(curP);camera.lookAt(curL);renderer.render(scene,camera);compose();
 if(playing)statusEl.textContent=`Memutar… ${((Date.now()-startMs)/1000).toFixed(0)} dtk`}
$('btnPlay').onclick=()=>{stopAll();Audio3.init();play()};
$('btnRec').onclick=()=>{stopAll();record()};
$('btnStop').onclick=()=>{stopAll();statusEl.textContent='Dihentikan.'};
resetWorld();frame();

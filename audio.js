// Musik latar (sintesis WebAudio) + efek suara. Semua masuk ke 'rec' agar ikut terekam.
const Audio3={ctx:null,timer:null,
 init(){if(this.ctx){if(this.ctx.state==='suspended')this.ctx.resume();return}
  const c=this.ctx=new (window.AudioContext||window.webkitAudioContext)();
  this.master=c.createGain();this.master.gain.value=.6;this.rec=c.createMediaStreamDestination();
  this.master.connect(c.destination);this.master.connect(this.rec);
  this.mus=c.createGain();this.mus.gain.value=.22;this.mus.connect(this.master);
  this.sfxG=c.createGain();this.sfxG.gain.value=.9;this.sfxG.connect(this.master);c.resume()},
 tone(f,t,d,type,g,out,slide){const c=this.ctx,o=c.createOscillator(),a=c.createGain();o.type=type||'triangle';
  o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);
  a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g||.3,t+.01);a.gain.exponentialRampToValueAtTime(.001,t+d);
  o.connect(a);a.connect(out||this.mus);o.start(t);o.stop(t+d+.05)},
 noise(t,d,g){const c=this.ctx,b=c.createBuffer(1,c.sampleRate*d,c.sampleRate),a=b.getChannelData(0);
  for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);
  const s=c.createBufferSource();s.buffer=b;const gn=c.createGain();gn.gain.value=g;s.connect(gn);gn.connect(this.sfxG);s.start(t)},
 startMusic(){this.init();this.stopMusic();const c=this.ctx;let n=0,next=c.currentTime+.1;
  const ch=[0,5,7,0],mel=[12,16,19,16,14,17,21,17],f=s=>261.63*Math.pow(2,s/12);
  this.timer=setInterval(()=>{while(next<c.currentTime+.3){const r=ch[Math.floor(n/8)%4];
   this.tone(f(r+mel[n%8]),next,.18,'triangle',.3);if(n%2===0)this.tone(f(r-12),next,.25,'sine',.5);next+=.2;n++}},100)},
 stopMusic(){clearInterval(this.timer);this.timer=null},
 sfx(n){if(!this.ctx)return;const t=this.ctx.currentTime,o=this.sfxG;
  switch(n){
   case'ding':this.tone(880,t,.3,'sine',.4,o);this.tone(1320,t+.12,.4,'sine',.4,o);break;
   case'boing':this.tone(200,t,.4,'sine',.5,o,700);break;
   case'sting':[400,500,600].forEach(f=>this.tone(f,t,.6,'sawtooth',.18,o,f*.7));break;
   case'door':this.noise(t,.15,.6);this.tone(110,t,.3,'sine',.6,o,60);break;
   case'crunch':for(let i=0;i<4;i++)this.noise(t+i*.09,.07,.8);break;
   case'sneak':for(let i=0;i<4;i++)this.tone(300,t+i*.25,.06,'square',.12,o);break}}
};

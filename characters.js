// Desain karakter + sistem animasi. Edit DEFS untuk mengubah tampilan/suara.
const DEFS={
 raka:{name:'Raka',tag:'#ff6b6b',skin:0xf1c27d,shirt:0xe74c3c,pants:0x34495e,hair:0x1b1b1b,h:1.0,style:'spiky',pitch:1.5,start:[6.3,.5]},
 abah:{name:'Abah',tag:'#4cd97b',skin:0xd9a066,shirt:0x2e8b57,pants:0x4a3b2a,hair:0x111111,h:1.1,style:'peci',pitch:.6,start:[-5,2]},
 mamah:{name:'Mamah',tag:'#ff7ad9',skin:0xf0c9a0,shirt:0xe91e8c,pants:0x6c3483,hair:0x222222,h:1.0,style:'bun',pitch:1.2,start:[.3,-2.6],hidden:true},
 sari:{name:'Kak Sari',tag:'#5bc0ff',skin:0xf3cfa5,shirt:0x3498db,pants:0xf39c12,hair:0x3b2314,h:1.0,style:'long',pitch:1.75,start:[-2,1.5]}
};
const EMO={
 neutral:{by:0,br:0,mw:1,mo:.2,eh:1}, happy:{by:.02,br:-.1,mw:1.6,mo:.35,eh:.9},
 angry:{by:-.03,br:.5,mw:1.1,mo:.3,eh:.8}, shock:{by:.08,br:-.2,mw:.7,mo:1,eh:1.3},
 sad:{by:0,br:-.45,mw:.7,mo:.1,eh:.9}, smirk:{by:.01,br:.2,mw:1.3,mo:.1,eh:.7}
};
class Character{
 constructor(id,d){
  this.id=id;this.def=d;this.target=null;this.arrive=null;this.ry=0;this.mvs=0;this.speaking=false;this.a=null;this.bl=2;this.off=Math.random()*6;
  this.e=EMO.neutral;this.cur={...EMO.neutral};
  const g=this.g=new THREE.Group();g.scale.setScalar(d.h);
  const M=(geo,c)=>new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c}));
  const body=this.body=M(new THREE.CylinderGeometry(.34,.42,.95,16),d.shirt);body.position.y=1.05;
  if(d.style==='peci')body.scale.x=1.2;g.add(body);
  this.legs=[-1,1].map(s=>{const p=new THREE.Group();p.position.set(s*.2,.62,0);
   const l=M(new THREE.CylinderGeometry(.14,.13,.62,10),d.pants);l.position.y=-.31;
   const f=M(new THREE.SphereGeometry(.17,10,8),0x222222);f.scale.set(1,.6,1.4);f.position.set(0,-.62,.07);p.add(l,f);g.add(p);return p});
  this.arms=[-1,1].map(s=>{const p=new THREE.Group();p.position.set(s*.46*(d.style==='peci'?1.15:1),1.42,0);
   const a=M(new THREE.CylinderGeometry(.1,.09,.7,10),d.shirt);a.position.y=-.35;
   const h=M(new THREE.SphereGeometry(.12,10,8),d.skin);h.position.y=-.74;p.add(a,h);g.add(p);return p});
  const hd=this.head=new THREE.Group();hd.position.y=1.95;g.add(hd);
  hd.add(M(new THREE.SphereGeometry(.5,24,18),d.skin));
  this.eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(s*.19,.07,.43);
   const w=M(new THREE.SphereGeometry(.11,12,10),0xffffff),p=M(new THREE.SphereGeometry(.055,10,8),0x111111);p.position.z=.08;e.add(w,p);hd.add(e);return e});
  this.brows=[-1,1].map(s=>{const b=M(new THREE.BoxGeometry(.17,.035,.03),0x111111);b.position.set(s*.19,.24,.47);hd.add(b);return b});
  this.mouth=M(new THREE.SphereGeometry(.09,12,8),0x7a1f2b);this.mouth.position.set(0,-.2,.46);hd.add(this.mouth);
  const st=d.style;
  if(st==='peci'){const p=M(new THREE.CylinderGeometry(.3,.33,.24,16),0x111111);p.position.y=.52;hd.add(p);
   const m=M(new THREE.BoxGeometry(.3,.05,.05),0x111111);m.position.set(0,-.1,.48);hd.add(m)}
  else{const cap=M(new THREE.SphereGeometry(.53,20,12,0,Math.PI*2,0,Math.PI/2),d.hair);cap.position.y=.03;cap.rotation.x=-.3;hd.add(cap);
   if(st==='spiky')for(let i=0;i<5;i++){const c=M(new THREE.ConeGeometry(.12,.3,6),d.hair);const an=i/5*Math.PI*2;c.position.set(Math.cos(an)*.22,.52,Math.sin(an)*.22-.05);hd.add(c)}
   if(st==='bun'){const b=M(new THREE.SphereGeometry(.2,12,10),d.hair);b.position.set(0,.6,-.15);hd.add(b)}
   if(st==='long'){const b=M(new THREE.BoxGeometry(.95,.95,.2),d.hair);b.position.set(0,-.15,-.38);hd.add(b)}}
  this.reset();
 }
 reset(){const s=this.def.start;this.g.position.set(s[0],0,s[1]);this.g.rotation.y=0;this.ry=0;this.target=null;this.a=null;this.speaking=false;this.g.visible=!this.def.hidden;this.setEmo('neutral')}
 setEmo(n){this.e=EMO[n]||EMO.neutral}
 moveTo(x,z){return new Promise(r=>{this.target={x,z};this.arrive=r})}
 doAct(n,dur){this.a={n,t0:this.t||0,dur:dur||({jump:.6,shock:.5,shake:1,laugh:1.2,point:1.5}[n]||1)}}
 update(t,dt){
  this.t=t;const g=this.g,c=this.cur,k=Math.min(1,dt*10);
  for(const key in this.e)c[key]+=(this.e[key]-c[key])*k;
  let mv=0;
  if(this.target){const dx=this.target.x-g.position.x,dz=this.target.z-g.position.z,d=Math.hypot(dx,dz);
   if(d>.06){const s=Math.min(d,dt*2.3);g.position.x+=dx/d*s;g.position.z+=dz/d*s;this.ry=Math.atan2(dx,dz);mv=1}
   else{this.target=null;this.ry=0;if(this.arrive){const f=this.arrive;this.arrive=null;f()}}}
  this.mvs+=(mv-this.mvs)*Math.min(1,dt*10);const m=this.mvs;
  const da=((this.ry-g.rotation.y+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;g.rotation.y+=da*Math.min(1,dt*8);
  const sw=Math.sin(t*9+this.off),idle=Math.sin(t*2+this.off);
  let jump=0,hy=0,hx=0,rax=null,lax=null;const a=this.a;
  if(a){const p=(t-a.t0)/a.dur;if(p>=1)this.a=null;else switch(a.n){
   case'jump':jump=Math.abs(Math.sin(p*Math.PI))*.7;rax=lax=-2.5;break;
   case'shock':jump=Math.sin(p*Math.PI)*.35;hx=-.25;break;
   case'shake':hy=Math.sin(p*Math.PI*6)*.45;break;
   case'laugh':hx=Math.sin(t*25)*.08;jump=Math.abs(Math.sin(t*14))*.08;break;
   case'point':rax=-1.5;break}}
  g.position.y=jump+Math.abs(sw)*.06*m;
  this.legs[0].rotation.x=sw*.7*m;this.legs[1].rotation.x=-sw*.7*m;
  this.body.scale.y=1+idle*.015;
  const sp=this.speaking;
  const rt=rax!==null?rax:sp?-.5+Math.sin(t*5)*.45:-sw*.6*m;
  this.arms[1].rotation.x+=(rt-this.arms[1].rotation.x)*Math.min(1,dt*12);
  this.arms[0].rotation.x=lax!==null?lax:sw*.6*m+idle*.05;
  this.arms[0].rotation.z=-(.1+(sp?.05:0));this.arms[1].rotation.z=.1+(sp?.05:0);
  this.head.rotation.x=hx+(sp?Math.sin(t*6)*.06:0);this.head.rotation.y=hy+(sp?Math.sin(t*3)*.1:0);
  this.bl-=dt;if(this.bl<-.12)this.bl=2+Math.random()*3;
  const ey=c.eh*(this.bl<0?.1:1);this.eyes.forEach(e=>e.scale.y=ey);
  this.brows.forEach((b,i)=>{const s=i?1:-1;b.position.y=.24+c.by;b.rotation.z=s*c.br});
  const open=sp?c.mo+Math.abs(Math.sin(t*13+this.off))*.55:c.mo;
  this.mouth.scale.set(c.mw*1.2,Math.max(.12,open)*1.6,.5);
 }
}

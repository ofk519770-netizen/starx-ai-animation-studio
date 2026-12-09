// Lingkungan rumah (potongan penampang). Kiri = ruang tamu, kanan = dapur/ruang makan.
function buildHouse(scene){
 const mat=(c,em)=>new THREE.MeshLambertMaterial({color:c,emissive:em||0});
 const box=(w,h,d,c,x,y,z,em,parent)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c,em));m.position.set(x,y,z);(parent||scene).add(m);return m};
 box(18,.2,10,0xc89b6d,0,-.1,.5);
 box(18,5,.2,0xfff1d6,0,2.5,-3.2);box(.2,5,10,0xffe3b3,-9,2.5,.5);box(.2,5,10,0xffe3b3,9,2.5,.5);
 box(18,.8,.25,0xd9a066,0,.4,-3.05);
 const rug=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.2,.03,32),mat(0xd9534f));rug.position.set(-4,.02,.8);scene.add(rug);
 box(3.2,.7,1.1,0x5b7fa6,-5,.35,-2.4);box(3.2,1,.3,0x4a6a90,-5,.9,-2.85);box(.3,.9,1.1,0x4a6a90,-6.7,.55,-2.4);box(.3,.9,1.1,0x4a6a90,-3.3,.55,-2.4);
 box(2.4,.6,.8,0x8d5a2b,-1.8,.3,-2.6);box(2.2,1.3,.12,0x222222,-1.8,2,-3.05);box(2,1.1,.05,0x4fc3f7,-1.8,2,-2.97,0x1a5a7a);
 box(2.4,1.8,.08,0xffffff,-5,2.8,-3.1);box(2.1,1.5,.05,0x87ceeb,-5,2.8,-3.04,0x3a6a8a);
 box(1.4,3,.1,0x8b5a2b,.3,1.5,-3.08);const kn=new THREE.Mesh(new THREE.SphereGeometry(.07),mat(0xffd700));kn.position.set(.8,1.5,-3);scene.add(kn);
 box(4,1,1,0xeeeeee,5.1,.5,-2.6);box(4.2,.1,1.2,0x555555,5.1,1.05,-2.6);box(1.3,2.6,1.1,0xcfd8dc,8,1.3,-2.4);
 box(3,.12,1.6,0xa0522d,3.6,.85,.2);
 [[2.2,-.5],[5,-.5],[2.2,.9],[5,.9]].forEach(p=>box(.12,.8,.12,0x7a3b1d,p[0],.4,p[1]));
 const plate=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,.04,24),mat(0xffffff));plate.position.set(3.6,.93,.3);scene.add(plate);
 const chicken=new THREE.Group();chicken.position.set(3.6,1.08,.3);scene.add(chicken);
 const body=new THREE.Mesh(new THREE.SphereGeometry(.2,12,10),mat(0xc8761e));body.scale.set(1.3,.8,.9);chicken.add(body);
 const bone=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.3,8),mat(0xffffff));bone.rotation.z=1.2;bone.position.set(.25,.05,0);chicken.add(bone);
 const bones=new THREE.Group();bones.position.set(3.6,.98,.3);bones.visible=false;scene.add(bones);
 [0,1,2].forEach(i=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.28,6),mat(0xf5f5f5));b.rotation.z=i*1.1+.3;b.rotation.y=i;b.position.set((i-1)*.12,0,(i%2)*.08);bones.add(b)});
 return {chicken,bones};
}

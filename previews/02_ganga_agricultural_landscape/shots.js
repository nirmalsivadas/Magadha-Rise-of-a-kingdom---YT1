const K=KAZ,T=K.THREE;
K.config({hud:false});
function patch(scene,x,z,w,d,color){scene.add(K.box(w,.035,d,color,x,.05,z));}
function lowHill(scene,x,z,sx,sy,sz,color){
  const m=K.ball(1,color,x,sy*.55,z,1);m.scale.set(sx,sy,sz);scene.add(m);
}
const scene=K.outdoor({skyTop:'#8FB8C2',skyBottom:'#E9DDBF',fog:0xD8D0B7,fogNear:16,fogFar:58,grass:0x758B5B,sunPos:[-7,14,8],range:26});
lowHill(scene,-10,-16,5,2.2,3,0x77805D);lowHill(scene,-3,-19,6,2.6,3,0x87906A);lowHill(scene,6,-19,5,2.4,3,0x75825F);lowHill(scene,13,-16,4,2,3,0x83906A);
// Field patches in muted rice and earth greens; their patchwork is illustrative.
[[-8,5,5,5,0x82915F],[-3,7,4,4,0x9C9A60],[5,6,5,5,0x708659],[9,2,4,5,0xA39461],[-9,-1,4,5,0x82915F],[7,-5,5,4,0x8A9565],[-5,-7,5,4,0xA39361]].forEach(a=>patch(scene,...a));
for(let i=0;i<7;i++){const x=-9+i*2.8;scene.add(K.box(.09,.05,4.4,0xB4A36C,x,.1,-6+(i%2)*.4));}
// Meandering Ganga ribbon and a smaller tributary, both schematic.
const riverShape=new T.Shape();riverShape.moveTo(-13,-8);riverShape.bezierCurveTo(-8,-7,-7,-3,-3,-2);riverShape.bezierCurveTo(1,-1,3,2,5,4);riverShape.bezierCurveTo(7,6,10,7,13,8);riverShape.lineTo(13,5);riverShape.bezierCurveTo(9,4,6,3,4,1);riverShape.bezierCurveTo(2,-1,0,-4,-4,-5);riverShape.bezierCurveTo(-8,-6,-9,-9,-13,-11);riverShape.closePath();
const water=K.mesh(new T.ShapeGeometry(riverShape,24),K.mat(0x4F91A0),0,.13,0);water.rotation.x=-Math.PI/2;scene.add(water);
const tributary=new T.Mesh(new T.BoxGeometry(7,.035,.36),new T.MeshBasicMaterial({color:0x689BA3}));tributary.position.set(-4,.18,2.4);tributary.rotation.y=-.59;scene.add(tributary);
for(let i=0;i<9;i++)scene.add(K.tree(-12+i*3,-12+(i%3),.7+(i%2)*.12,50+i,[0x355B48,0x4D704C]));
for(let x=-9;x<=9;x+=3){for(let j=0;j<6;j++)scene.add(K.box(2.1,.025,.045,0xB5A66F,x,.105,-5.5+j*.48));}
for(let x=-8;x<=8;x+=4){for(let j=0;j<4;j++)scene.add(K.box(3.2,.025,.06,0xB5A66F,x,.105,7+j*.85));}
const cam=K.camera(42);
const title=K.label('GANGA PLAIN',1.35,'#25313A','700 58px Georgia,serif');scene.add(title);
const tag=K.label('FERTILE ALLUVIAL LAND',.95,'#25313A','700 40px Arial,sans-serif');scene.add(tag);
const riverTag=K.label('GANGA + TRIBUTARIES',.85,'#25313A','700 38px Arial,sans-serif');scene.add(riverTag);
function pin(sprite,y){const d=new T.Vector3();cam.getWorldDirection(d);const u=new T.Vector3(0,1,0).applyQuaternion(cam.quaternion).normalize();sprite.position.copy(cam.position).addScaledVector(d,10).addScaledVector(u,y);}
K.shot({dur:4,setup(){return {scene,camera:cam,update(t,k){K.dolly(cam,k,[0,12,21],[0,10,18],[0,1,-3]);pin(title,3.05);pin(tag,2.25);pin(riverTag,-.9);}}},hud:false,vignette:true});











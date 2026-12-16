const K=KAZ,T=K.THREE;
K.config({hud:false});
const scene=K.outdoor({skyTop:'#8DAEAF',skyBottom:'#E7D8B6',fog:0xD7CDB5,fogNear:17,fogFar:60,grass:0x667B52,sunPos:[-6,13,7],range:28});
function hill(x,y,z,sx,sy,sz,color){const h=K.ball(1,color,x,y,z,1);h.scale.set(sx,sy,sz);scene.add(h);}
 // Uneven faceted hill ring around an open basin; not a wall or fortress.
hill(-8,1.7,-2,3.3,2.7,4.2,0x687957);hill(-5,2.1,-9,4.3,3.1,3.5,0x78845B);
hill(0,2.5,-12,4.4,3.4,3.7,0x667650);hill(7,2,-9,4.1,3,3.8,0x78815A);
hill(10,1.6,-2,3.6,2.5,4.0,0x647651);hill(7,1.5,6,3.2,2.5,3.6,0x74825A);
hill(-7,1.7,7,3.4,2.6,3.8,0x71805A);
// A small, explicitly interpretive settlement of simple unlabeled blocks.
const houseColors=[0xA77B50,0xB58A5B,0x94714F,0xC09A68];
[[-1.9,.2,-1.0],[-.8,.2,-1.6],[.5,.2,-1.2],[1.7,.2,-.7],[-1.3,.2,.4],[.2,.2,.3],[1.5,.2,.6],[-.2,.2,1.2]].forEach((p,i)=>{
 const [x,y,z]=p; scene.add(K.box(.75,.42,.62,houseColors[i%houseColors.length],x,y+.21,z));
 scene.add(K.box(.82,.12,.69,0x775A43,x,y+.48,z));
});
const cam=K.camera(40);
const title=K.label('RAJAGRIHA',1.35,'#25313A','700 58px Georgia,serif');scene.add(title);
const note1=K.label('BASIN AMONG HILLS',.94,'#25313A','700 38px Arial,sans-serif');scene.add(note1);
const note2=K.label('MAY HAVE OFFERED DEFENSIVE ADVANTAGES',.78,'#25313A','700 32px Arial,sans-serif');scene.add(note2);
const note3=K.label('FORTIFICATION CHRONOLOGY DEBATED',.78,'#25313A','700 32px Arial,sans-serif');scene.add(note3);
const interpret=K.label('INTERPRETIVE SETTLEMENT',.8,'#F7F0E0','700 30px Arial,sans-serif');scene.add(interpret);
function pin(sprite,y){const d=new T.Vector3();cam.getWorldDirection(d);const u=new T.Vector3(0,1,0).applyQuaternion(cam.quaternion).normalize();sprite.position.copy(cam.position).addScaledVector(d,11).addScaledVector(u,y);}
K.shot({dur:4,setup(){return {scene,camera:cam,update(t,k){K.dolly(cam,k,[0,11,19],[0,9.5,16.5],[0,1,-2]);pin(title,3.15);pin(note1,2.25);pin(note2,1.4);pin(note3,.55);pin(interpret,-3.25);}}},hud:false,vignette:true});




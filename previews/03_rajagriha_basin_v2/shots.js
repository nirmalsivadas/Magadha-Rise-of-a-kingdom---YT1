const K=KAZ,T=K.THREE;
K.config({hud:false});
const scene=K.outdoor({skyTop:'#9BB9B5',skyBottom:'#E9D9B9',fog:0xD8CDB5,fogNear:22,fogFar:74,grass:0x667B52,sunPos:[-9,17,5],range:34});
function hill(cx,cz,rx,rz,h,seed,color){
 const geo=new T.PlaneGeometry(rx*2,rz*2,14,12),p=geo.attributes.position;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=-p.getY(i),r=Math.sqrt((x/rx)**2+(z/rz)**2);
  const ridge=Math.max(0,1-r),w=.76+.13*Math.sin(x*.42+seed)+.11*Math.cos(z*.38-seed);
  const spur=.18*Math.max(0,Math.sin((x+z+seed)*.32));
  p.setZ(i,h*Math.pow(ridge,1.15)*w+spur*ridge);
 }
 geo.computeVertexNormals();const m=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:1,flatShading:true,side:T.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(cx,0,cz);m.receiveShadow=true;scene.add(m);return m;
}
// Uneven ring of hills with open gaps; this is terrain, not a fortification.
hill(-10,-6,8,9,5.2,1,0x687957);hill(-7,-15,9,7,5.7,4,0x78845B);
hill(3,-18,10,7,5.1,6,0x667650);hill(11,-9,7,9,5.4,8,0x78815A);
hill(10,4,7,8,4.0,10,0x647651);hill(-8,6,7,8,4.1,12,0x74825A);
// Low central basin with gently varying floor.
const basinGeo=new T.PlaneGeometry(25,22,24,20),bp=basinGeo.attributes.position;
for(let i=0;i<bp.count;i++){const x=bp.getX(i),z=-bp.getY(i);bp.setZ(i,.05*Math.sin(x*.45)*Math.cos(z*.35));}
basinGeo.computeVertexNormals();const basin=new T.Mesh(basinGeo,new T.MeshStandardMaterial({color:0x7A865D,roughness:1,flatShading:true,side:T.DoubleSide}));basin.rotation.x=-Math.PI/2;basin.position.set(0,.05,0);scene.add(basin);
// Small, varied settlement masses: deliberately schematic and interpretive.
const houses=[[-3.2,-1.8,1.0,.58,.82],[-1.6,-2.5,.75,.48,.68],[.1,-2.0,1.15,.62,.82],[2.2,-1.2,.82,.52,.72],[-2.5,.2,.7,.48,.62],[-.8,.45,1.05,.58,.86],[1.0,.35,.72,.5,.7],[2.8,.7,.9,.55,.72],[-1.2,2.0,.8,.48,.64],[1.0,2.1,1.2,.62,.9]];
const earth=[0xA77B50,0xB58A5B,0x94714F,0xC09A68];
houses.forEach((a,i)=>{
 const [x,z,w,h,d]=a;const body=K.box(w,h,d,earth[i%earth.length],x,h/2+.08,z);
 body.rotation.y=((i%4)-1.5)*.09;scene.add(body);
 const roof=K.box(w*1.05,.10,d*1.04,0x775A43,x,h+.13,z);roof.rotation.y=body.rotation.y;scene.add(roof);
});
// Earth-toned irregular path links the settlement pockets without suggesting a formal street plan.
function groundRibbon(points,width,color,y=.13){
 const v=[],idx=[];for(let i=0;i<points.length;i++){const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,px=-dz/l,pz=dx/l;
 v.push(points[i][0]+px*width/2,y,points[i][1]+pz*width/2,points[i][0]-px*width/2,y,points[i][1]-pz*width/2);
 if(i<points.length-1){const j=i*2;idx.push(j,j+1,j+2,j+1,j+3,j+2);}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx);g.computeVertexNormals();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({color,roughness:1,flatShading:true,side:T.DoubleSide}));scene.add(m);
}
groundRibbon([[-5,5],[-3,3],[-1,1],[1,-1],[4,-3]],.52,0xA58B61,.12);
const cam=K.camera(44);
function panel(text,y,font='700 32px Arial,sans-serif'){
 const c=document.createElement('canvas');c.width=1024;c.height=150;const g=c.getContext('2d');
 g.fillStyle='rgba(232,216,181,.94)';g.fillRect(0,0,c.width,c.height);g.strokeStyle='#7C684B';g.lineWidth=4;g.strokeRect(3,3,c.width-6,c.height-6);
 g.fillStyle='#25313A';g.textAlign='center';g.textBaseline='middle';g.font=font;g.fillText(text,512,77,980);
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;
 const s=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthTest:false,depthWrite:false}));s.scale.set(3.65,.54,1);scene.add(s);return s;
}
const p0=panel('RAJAGRIHA · INTERPRETIVE SETTING',3.1,'700 38px Georgia,serif');
const p1=panel('BASIN AMONG HILLS · MAY HAVE OFFERED DEFENSIVE ADVANTAGES',2.35,'600 31px Arial,sans-serif');
const p2=panel('FORTIFICATION CHRONOLOGY DEBATED',1.6,'700 30px Arial,sans-serif');
const p3=panel('SETTLEMENT RECONSTRUCTION: INTERPRETIVE',-3.55,'700 28px Arial,sans-serif');
function pin(s,y){const d=new T.Vector3();cam.getWorldDirection(d);const u=new T.Vector3(0,1,0).applyQuaternion(cam.quaternion).normalize();s.position.copy(cam.position).addScaledVector(d,9).addScaledVector(u,y);}
K.shot({dur:4,setup(){return{scene,camera:cam,update(t,k){K.dolly(cam,k,[0,12,23],[0,9,18],[0,1,0]);pin(p0,3.1);pin(p1,2.35);pin(p2,1.6);pin(p3,-3.15);}}},hud:false,vignette:true});


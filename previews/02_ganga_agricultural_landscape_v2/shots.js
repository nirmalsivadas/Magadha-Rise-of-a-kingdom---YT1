const K=KAZ,T=K.THREE;
K.config({hud:false});
const scene=K.outdoor({skyTop:'#8FB8C2',skyBottom:'#E9DDBF',fog:0xD8D0B7,fogNear:24,fogFar:72,grass:0x758B5B,sunPos:[-8,15,7],range:32});
function height(x,z){return .10*Math.sin(x*.34)*Math.cos(z*.25)+.07*Math.sin((x+z)*.31);}
function terrain(w,d,nx,nz,fn,mat,x=0,z=0){
 const geo=new T.PlaneGeometry(w,d,nx,nz),p=geo.attributes.position;
 for(let i=0;i<p.count;i++){const xx=p.getX(i),zz=-p.getY(i);p.setZ(i,fn(xx+x,zz+z));}
 geo.computeVertexNormals();const m=new T.Mesh(geo,mat);m.rotation.x=-Math.PI/2;m.position.set(x,0,z);m.receiveShadow=true;scene.add(m);return m;
}
const fieldMat=new T.MeshStandardMaterial({color:0x71845B,roughness:.98,flatShading:true});
terrain(70,70,44,44,height,fieldMat,0,-4);
function groundPatch(points,color,y=.12){
 const s=new T.Shape();s.moveTo(points[0][0],-points[0][1]);for(let i=1;i<points.length;i++)s.lineTo(points[i][0],-points[i][1]);s.closePath();
 const m=new T.Mesh(new T.ShapeGeometry(s),new T.MeshStandardMaterial({color,roughness:1,side:T.DoubleSide,flatShading:true}));
 m.rotation.x=-Math.PI/2;m.position.y=y;m.receiveShadow=true;scene.add(m);return m;
}
// Irregular, muted field plots; furrows are sparse, low, and purely illustrative.
groundPatch([[-12,7],[-7,5],[-3,7],[-4,12],[-10,13]],0x879451,.42);
groundPatch([[-2,8],[3,6],[7,8],[8,13],[1,14]],0xA69A4F,.42);
groundPatch([[9,1],[14,0],[17,4],[14,9],[9,7]],0x8E9A59,.42);
groundPatch([[-16,-1],[-11,-3],[-8,1],[-10,5],[-15,4]],0xA99A5B,.42);
groundPatch([[4,-7],[10,-9],[14,-5],[12,-1],[6,-2]],0x879451,.42);

function furrow(x,z,len,ang,color=0xB5A66F){
 const row=K.box(len,.025,.045,color,x,.32,z);row.rotation.y=ang;row.castShadow=false;scene.add(row);
}
for(const a of [[-9,7,3.8,.12],[-8,8,3.8,.12],[-7,9,3.8,.12],[-6,10,3.8,.12],[2,8,3.8,-.18],[3,9,3.8,-.18],[4,10,3.8,-.18],[5,11,3.8,-.18],[11,1,3.4,.42],[12,2,3.4,.42],[13,3,3.4,.42],[-13,-1,3.5,-.35],[-12,0,3.5,-.35],[-11,1,3.5,-.35]])furrow(...a);
function riverRibbon(points,width,color,y=.14){
 const pos=[],idx=[];
 for(let i=0;i<points.length;i++){
  const prev=points[Math.max(0,i-1)],next=points[Math.min(points.length-1,i+1)];
  let dx=next[0]-prev[0],dz=next[1]-prev[1],len=Math.hypot(dx,dz)||1;const px=-dz/len,pz=dx/len;
  const w=typeof width==='function'?width(i/(points.length-1)):width;
  pos.push(points[i][0]+px*w/2,y,points[i][1]+pz*w/2,points[i][0]-px*w/2,y,points[i][1]-pz*w/2);
  if(i<points.length-1){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2);}
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();
 const mat=new T.MeshStandardMaterial({color,roughness:.42,metalness:.04,flatShading:true,side:T.DoubleSide});const m=new T.Mesh(geo,mat);m.receiveShadow=true;scene.add(m);return m;
}
// Main Ganga ribbon is intentionally modest in frame; the smaller branch is schematic.
riverRibbon([[-19,4],[-14,3],[-10,2],[-6,1],[0,0],[6,-1],[12,-2],[18,-3]],1.25,'#4F91A0',.18);
riverRibbon([[-15,-5],[-12,-3],[-9,-2],[-6,-1],[0,0]],.78,'#689BA3',.21);
function hill(cx,cz,rx,rz,h,seed,color){
 const geo=new T.PlaneGeometry(rx*2,rz*2,12,10),p=geo.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=-p.getY(i);const r=Math.sqrt((x/rx)**2+(z/rz)**2);const ridge=Math.max(0,1-r);const wave=.78+.12*Math.sin((x+seed)*.7)+.10*Math.cos((z-seed)*.55);p.setZ(i,h*Math.pow(ridge,1.25)*wave);}
 geo.computeVertexNormals();const m=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:1,flatShading:true,side:T.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(cx,0,cz);scene.add(m);return m;
}
hill(-11,-17,9,8,3.1,2,0x89906B);hill(2,-21,13,8,3.8,5,0x7F8A63);hill(14,-16,8,9,3.2,8,0x89906B);
for(const a of [[-17,-14,.95],[ -13,-12,.8],[-8,-15,.92],[0,-13,.85],[6,-15,.95],[13,-13,.78],[18,-11,.88],[-2,-18,.72]])scene.add(K.tree(a[0],a[1],a[2],60+Math.round(a[0]+20),[0x355B48,0x4D704C,0x627C52]));
const cam=K.camera(43);
const title=K.label('GANGA PLAIN',1.25,'#25313A','700 58px Georgia,serif');scene.add(title);
const tag=K.label('FERTILE ALLUVIAL FIELDS',.82,'#25313A','700 36px Arial,sans-serif');scene.add(tag);
const net=K.label('SCHEMATIC RIVER NETWORK',.7,'#25313A','700 30px Arial,sans-serif');scene.add(net);
function pin(s,y){const d=new T.Vector3();cam.getWorldDirection(d);const u=new T.Vector3(0,1,0).applyQuaternion(cam.quaternion).normalize();s.position.copy(cam.position).addScaledVector(d,10).addScaledVector(u,y);}
K.shot({dur:4,setup(){return{scene,camera:cam,update(t,k){K.dolly(cam,k,[0,14,22],[0,12,20],[0,0,-3]);pin(title,3.05);pin(tag,2.28);pin(net,-.9);}}},hud:false,vignette:true});


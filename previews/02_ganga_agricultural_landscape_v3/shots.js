const K=KAZ,T=K.THREE; K.config({hud:false});
const scene=K.outdoor({skyTop:'#88ADB4',skyBottom:'#E8DDBF',fog:0xD8D0B7,fogNear:30,fogFar:82,grass:0x71845B,sunPos:[-10,18,9],range:38});
scene.add(new T.DirectionalLight(0xFFE4B2,1.1)); scene.add(new T.HemisphereLight(0xC9DDE1,0x8F7652,.65));
function height(x,z){return .09*Math.sin(x*.25)*Math.cos(z*.22)+.05*Math.sin((x+z)*.27);}
const groundGeo=new T.PlaneGeometry(76,82,44,48),gp=groundGeo.attributes.position;
for(let i=0;i<gp.count;i++){let x=gp.getX(i),z=-gp.getY(i);gp.setZ(i,height(x,z));}groundGeo.computeVertexNormals();const ground=new T.Mesh(groundGeo,new T.MeshStandardMaterial({color:0x71845B,roughness:1,flatShading:true}));ground.rotation.x=-Math.PI/2;ground.position.z=-1;ground.receiveShadow=true;scene.add(ground);
function parcel(points,color){const verts=[];for(const p of points)verts.push(p[0],.26,p[1]);const idx=[];for(let i=1;i<points.length-1;i++)idx.push(0,i,i+1);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(idx);g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({color,roughness:1,flatShading:true,side:T.DoubleSide}));m.receiveShadow=true;scene.add(m);return m;}
const fields=[
 {p:[[-18,-10],[-12,-11],[-9,-7],[-12,-3],[-18,-4]],c:0x9A985B,a:-.1},
 {p:[[-10,-12],[-3,-13],[0,-9],[-3,-5],[-10,-6]],c:0xB09B58,a:.06},
 {p:[[2,-11],[9,-12],[12,-8],[9,-4],[2,-5]],c:0x879456,a:-.08},
 {p:[[12,-8],[18,-9],[20,-4],[15,-2],[11,-3]],c:0xA9A05F,a:.1},
 {p:[[-19,5],[-13,4],[-10,8],[-13,12],[-19,11]],c:0x879456,a:.04},
 {p:[[-8,6],[-2,4],[1,8],[-2,12],[-8,11]],c:0xA59A57,a:-.1},
 {p:[[4,5],[10,4],[13,8],[10,12],[4,11]],c:0x8B9654,a:.08},
 {p:[[14,7],[19,5],[21,9],[18,13],[13,12]],c:0xB09B58,a:-.05}
];
for(const f of fields){parcel(f.p,f.c);const cx=f.p.reduce((a,p)=>a+p[0],0)/f.p.length,cz=f.p.reduce((a,p)=>a+p[1],0)/f.p.length;for(let r=-2;r<=2;r++){const row=K.box(3.5,.018,.045,0xC1AD70,cx, .30,cz+r*.72);row.rotation.y=f.a;row.castShadow=false;scene.add(row);}}
function river(points,width,color,y){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(p[0],y,p[1])),false,'catmullrom',.35),N=96,pos=[],idx=[];for(let i=0;i<=N;i++){const t=i/N,q=curve.getPoint(t),d=curve.getTangent(t),l=Math.hypot(d.x,d.z)||1,w=width*(.55+.45*Math.sin(Math.PI*t*.5)),nx=-d.z/l,nz=d.x/l;pos.push(q.x+nx*w/2,y,q.z+nz*w/2,q.x-nx*w/2,y,q.z-nz*w/2);if(i<N){let j=i*2;idx.push(j,j+2,j+1,j+1,j+2,j+3);}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({color,roughness:.4,side:T.DoubleSide}));scene.add(m);return m;}
// A softly meandering main channel and a smaller tributary that narrows naturally into the confluence.
river([[-23,1],[-15,2],[-8,1],[0,0],[8,-1],[16,-.5],[23,1]],1.05,0x4F91A0,.31);
river([[-3,13],[-2,9],[-1,5],[0,2],[0,0]],.44,0x4F91A0,.31);
// Sparse, varied tree clusters frame cultivated ground and add depth.
for(const a of [[-21,-18,.85],[-17,-14,1.05],[-13,-17,.72],[-7,-15,.9],[1,-16,.8],[7,-15,1.05],[14,-16,.82],[20,-17,1.0],[-22,-7,.8],[-18,-6,.65],[18,-6,.85],[22,-4,.72],[-20,-21,.95],[18,-21,.85]])scene.add(K.tree(a[0],a[1],a[2],53+Math.round(a[0]+24),[0x355B48,0x4D704C,0x627C52]));
function hill(cx,cz,rx,rz,h,seed,color){const g=new T.PlaneGeometry(rx*2,rz*2,12,10),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),z=-p.getY(i),r=Math.sqrt((x/rx)**2+(z/rz)**2),v=Math.max(0,1-r);p.setZ(i,h*Math.pow(v,1.25)*(.8+.12*Math.sin((x+seed)*.7)+.08*Math.cos((z-seed)*.55)));}g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({color,roughness:1,flatShading:true,side:T.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(cx,0,cz);scene.add(m);}
hill(-18,-24,11,9,3.5,2,0x82906A);hill(-2,-28,13,10,4,5,0x75845D);hill(15,-24,10,9,3.3,8,0x89916D);
const cam=K.camera(45),title=K.label('GANGA AGRICULTURAL PLAIN',1.15,'#25313A','700 48px Georgia,serif'),tag=K.label('CULTIVATED PARCELS · SCHEMATIC RIVER NETWORK',.75,'#25313A','700 26px Arial,sans-serif');scene.add(title,tag);
function pin(s,y){const d=new T.Vector3();cam.getWorldDirection(d);const u=new T.Vector3(0,1,0).applyQuaternion(cam.quaternion).normalize();s.position.copy(cam.position).addScaledVector(d,10).addScaledVector(u,y);}
K.shot({dur:4,setup(){return{scene,camera:cam,update(t,k){K.dolly(cam,k,[0,14,24],[0,12,21],[0,0,-3]);pin(title,3.3);pin(tag,2.55);}}},hud:false,vignette:true});
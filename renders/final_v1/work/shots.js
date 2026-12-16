const K=KAZ,T=K.THREE,PI=Math.PI;
K.config({hud:false,capIn:.08,capOut:.18});
const capCss=document.createElement('style');capCss.textContent='#cap{font-size:calc(var(--u)*28px)!important;line-height:1.22!important}';document.head.appendChild(capCss);
// All cut points come from local silence detection + word-count matching against the copied original narration.
const B=[0.0,5.0,9.8,13.74,15.94,17.81,20.43,26.49,28.58,31.25,37.08,43.44,45.62,48.96,54.43,59.9,62.86,65.36,69.28,74.28,75.95,78.95,82.29,87.75,92.74,96.13,97.8,102.7,108.12];
const caps=[
'Imagine a time when ancient India<br>was divided into sixteen powerful Mahajanapadas.',
'Kosala, Avanti, Vatsa and Vajji<br>were all competing for power.',
'But eventually, one kingdom<br>rose above the rest.',
'That kingdom was Magadha.',
'But why Magadha?',
'What made it so powerful?',
"Magadha had something its rivals couldn't easily<br>match: a combination of geography,",
'natural resources and ambitious rulers.',
'Located in present-day Bihar,',
'Magadha possessed fertile agricultural land<br>watered by rivers like the Ganga and its tributaries.',
'This meant more crops, more food surplus<br>and greater revenue for its rulers.',
"But that wasn't all.",
'The nearby forests provided timber<br>and war elephants,',
'while access to iron deposits helped produce<br>stronger agricultural tools and weapons.',
'Its early capital, Rajagriha, was surrounded by hills,<br>making it naturally defensible.',
"But resources alone don't build kingdoms.",
'Bimbisara expanded Magadha through<br>marriage alliances',
'and military conquest, including<br>the annexation of Anga.',
'His successor, Ajatashatru, further expanded its power<br>through conflicts with neighbouring states,',
'including the Vajji confederacy.',
"Later, the Nandas consolidated<br>Magadha's dominance,",
'building upon the foundations laid<br>by earlier rulers.',
'Eventually, Magadha became the foundation<br>of the Mauryan Empire under Chandragupta Maurya.',
"So, Magadha didn't rise because<br>of one king or one battle.",
'It rose because geography<br>gave it opportunities,',
'resources gave it strength,',
'and successive rulers knew how to turn<br>both into power.',
"And that's how one among sixteen Mahajanapadas<br>became the centre of an empire!"
];
const C={paper:'#E8D8B5',ink:'#25313A',river:'#4F91A0',field:0x758B5B,forest:0x355B48,soil:0xA77B50,gold:'#D6AE5A',muted:'#6A604D'};
function drawMap(mode='regional'){
 const c=document.createElement('canvas');c.width=900;c.height=1600;const g=c.getContext('2d');const bg=g.createLinearGradient(0,0,0,1600);bg.addColorStop(0,'#F0E5CC');bg.addColorStop(1,'#D6C29B');g.fillStyle=bg;g.fillRect(0,0,900,1600);g.strokeStyle='#7C684B';g.lineWidth=3;g.strokeRect(30,30,840,1540);
 const titles={opening:'THE MAHAJANAPADAS',rivals:'RIVAL POLITIES',gradual:'A GRADUAL RISE',magadha:'MAGADHA',why:'WHY MAGADHA?',factors:'GEOGRAPHY · RESOURCES · RULERS',relief:'THE GANGA PLAIN',resources:'RESOURCES & LEADERSHIP',locator:'EASTERN GANGA REGION',iron:'IRON ACCESS',agency:'STATE-BUILDING',bimbisara:'BIMBISARA',anga:'MAGADHA & ANGA',conflict:'MAGADHA AND VAJJI',vajji:'VAJJI · CONFEDERACY',nanda:'THE NANDAS',layers:'FOUNDATIONS OF POWER',empire:'MAGADHA TO EMPIRE',noCause:'NO SINGLE CAUSE',closing:'FROM POLITY TO EMPIRE'};
 g.fillStyle=C.ink;g.textAlign='center';g.font='600 23px Georgia,serif';g.fillText('HISTORICAL GEOGRAPHY · SCHEMATIC',450,92);g.font='bold 44px Georgia,serif';g.fillText(titles[mode]||'MAGADHA · APPROXIMATE GEOGRAPHY',450,162);
 // Schematic subcontinent coast; not a political boundary.
 g.beginPath();g.moveTo(170,490);g.lineTo(210,430);g.lineTo(280,410);g.lineTo(350,360);g.quadraticCurveTo(470,320,590,350);g.lineTo(670,385);g.lineTo(730,420);g.lineTo(780,470);g.lineTo(825,490);g.lineTo(840,530);g.lineTo(800,570);g.lineTo(770,600);g.quadraticCurveTo(800,660,785,730);g.lineTo(760,820);g.lineTo(735,910);g.lineTo(700,1010);g.lineTo(665,1110);g.lineTo(620,1220);g.quadraticCurveTo(585,1310,550,1365);g.quadraticCurveTo(525,1320,500,1250);g.lineTo(465,1150);g.lineTo(430,1050);g.lineTo(400,955);g.lineTo(370,865);g.lineTo(340,780);g.lineTo(310,700);g.lineTo(280,630);g.lineTo(245,590);g.lineTo(215,560);g.lineTo(180,535);g.closePath();g.fillStyle='#C6B58D';g.fill();g.strokeStyle='#75654B';g.lineWidth=4;g.stroke();
 // Muted relief strokes and Ganga corridor.
 g.strokeStyle='rgba(90,92,70,.27)';g.lineWidth=2;for(let i=0;i<4;i++){g.beginPath();g.moveTo(300,445+i*18);g.quadraticCurveTo(470,375+i*17,700,450+i*18);g.stroke();}
 g.beginPath();g.moveTo(280,670);g.bezierCurveTo(390,642,500,682,590,665);g.bezierCurveTo(650,650,710,672,770,650);g.strokeStyle=C.river;g.lineWidth=9;g.lineCap='round';g.stroke();g.fillStyle='#315F68';g.font='italic 22px Georgia,serif';g.textAlign='left';g.fillText('Ganga',400,650);
 // Approximate eastern region focus; a gold focus wash is not a surveyed border.
 if(['gradual','magadha','why','factors','relief','resources','locator','agency','bimbisara','anga','conflict','vajji','nanda','layers','noCause'].includes(mode)){ 
  g.beginPath();g.ellipse(635,760,62,42,-.15,0,2*PI);g.fillStyle='rgba(214,174,90,.62)';g.fill();g.strokeStyle='#A87922';g.lineWidth=3;g.stroke();g.fillStyle='#755416';g.font='bold 22px Georgia,serif';g.textAlign='center';g.fillText('MAGADHA',635,755);
 }
 if(mode==='opening'||mode==='rivals'){
  // Sixteen markers form a symbolic index panel, not geospatial points.
  g.fillStyle='rgba(255,250,235,.86)';g.fillRect(70,790,250,255);g.strokeStyle='#7C684B';g.lineWidth=2;g.strokeRect(70,790,250,255);g.fillStyle=C.ink;g.font='bold 17px Arial,sans-serif';g.textAlign='center';g.fillText('16 TEXTUAL POLITIES',195,820);
  for(let i=0;i<16;i++){const x=104+(i%4)*60,y=855+Math.floor(i/4)*42;g.beginPath();g.arc(x,y,7,0,2*PI);g.fillStyle=i===10?'#D6AE5A':'#647A68';g.fill();}
  g.fillStyle=C.muted;g.font='14px Arial,sans-serif';g.fillText('symbols · not locations',195,1030);
 }
 if(mode==='rivals'){
  const labs=[['KOSALA',410,690],['VATSA',435,800],['VAJJI',600,680],['AVANTI',330,920],['MAGADHA',650,820]];g.font='bold 18px Arial,sans-serif';g.textAlign='center';for(const [s,x,y] of labs){g.fillStyle=s==='MAGADHA'?'#755416':C.ink;g.fillText(s,x,y);}
  for(let i=0;i<5;i++){g.beginPath();g.arc(635+(i%2)*18,700+Math.floor(i/2)*18,4,0,2*PI);g.fillStyle=C.river;g.fill();}
  g.font='italic 15px Georgia,serif';g.fillStyle=C.muted;g.fillText('VAJJI · CONFEDERACY',650,760);
 }
 if(mode==='locator'){g.fillStyle=C.ink;g.font='bold 19px Arial,sans-serif';g.textAlign='left';g.fillText('Magadha core · approximate',545,845);g.font='16px Arial,sans-serif';g.fillText('modern Bihar region for orientation',545,872);}
 if(mode==='anga'){g.fillStyle=C.ink;g.font='bold 19px Arial,sans-serif';g.textAlign='center';g.fillText('ANGA · CAMPA',735,745);g.beginPath();g.moveTo(635,760);g.lineTo(745,745);g.strokeStyle='#A87922';g.lineWidth=4;g.stroke();g.fillStyle=C.muted;g.font='15px Arial,sans-serif';g.fillText('literary account · broad expansion',580,900);}
 if(mode==='bimbisara'){g.beginPath();g.moveTo(635,760);g.quadraticCurveTo(500,700,430,700);g.strokeStyle='#7C684B';g.lineWidth=4;g.stroke();g.fillStyle=C.ink;g.font='bold 18px Arial,sans-serif';g.textAlign='center';g.fillText('KOSALA',420,690);g.fillStyle=C.muted;g.font='italic 15px Georgia,serif';g.fillText('alliance · literary tradition',480,735);}
 if(mode==='conflict'||mode==='vajji'){g.fillStyle='rgba(79,145,160,.22)';g.fillRect(590,610,145,110);g.strokeStyle='#4F91A0';g.setLineDash([6,5]);g.strokeRect(590,610,145,110);g.setLineDash([]);g.fillStyle=C.ink;g.font='bold 18px Arial,sans-serif';g.textAlign='center';g.fillText('VAJJI',660,640);for(let i=0;i<6;i++){g.beginPath();g.arc(620+(i%3)*28,668+Math.floor(i/3)*22,4,0,2*PI);g.fillStyle=C.river;g.fill();}}
 if(mode==='nanda'||mode==='layers'||mode==='noCause'){g.fillStyle=C.ink;g.font='bold 18px Arial,sans-serif';g.textAlign='center';g.fillText(mode==='nanda'?'NANDA · CONSOLIDATION':'GEOGRAPHY · RESOURCES · POLITICAL LINKS',480,940);}
 if(mode==='empire'||mode==='closing'){
  // Partial diffuse overlay: never fills the subcontinent and has no claimed frontier.
  g.beginPath();g.moveTo(455,655);g.bezierCurveTo(510,600,675,605,745,665);g.bezierCurveTo(770,725,730,830,690,875);g.bezierCurveTo(610,910,500,865,455,800);g.closePath();g.fillStyle='rgba(214,174,90,.20)';g.fill();g.setLineDash([8,7]);g.strokeStyle='#A87922';g.lineWidth=3;g.stroke();g.setLineDash([]);g.beginPath();g.ellipse(635,760,30,20,-.15,0,2*PI);g.fillStyle='#D6AE5A';g.fill();g.strokeStyle='#8E641B';g.lineWidth=3;g.stroke();g.fillStyle=C.ink;g.font='bold 17px Arial,sans-serif';g.textAlign='center';g.fillText('MAGADHA CORE',640,810);g.fillText('WIDER MAURYAN SPHERE · APPROXIMATE',600,910);g.font='italic 15px Georgia,serif';g.fillStyle=C.muted;g.fillText('limited regional overlay · no exact frontier',600,936);g.fillText('later capital: Pataliputra',640,840);
 }
 if(mode==='iron'){g.fillStyle='#555B5D';g.beginPath();g.moveTo(210,980);g.lineTo(260,920);g.lineTo(310,980);g.lineTo(280,1030);g.lineTo(220,1020);g.closePath();g.fill();g.fillStyle=C.ink;g.font='bold 17px Arial,sans-serif';g.textAlign='center';g.fillText('IRON ACCESS',260,1060);g.fillStyle=C.muted;g.font='italic 14px Georgia,serif';g.fillText('regional source area · role debated',270,1084);}
 // Map qualifiers are kept in the upper map area; the lower caption-safe area stays clear.
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;return tx;
}
function mapScene(mode,from=[0,0,10.8],to=[0,0,10.2],look=[0,0,0]){const scene=new T.Scene();scene.background=new T.Color('#17232D');scene.add(new T.AmbientLight(0xffffff,1.05));const key=new T.PointLight(0xFFE1AA,1.1,24);key.position.set(-3,5,7);scene.add(key);scene.add(K.box(4.7,8.15,.2,0x9B704A,0,0,-.24));const board=new T.Mesh(new T.PlaneGeometry(4.5,8),new T.MeshBasicMaterial({map:drawMap(mode)}));board.position.z=-.12;scene.add(board);const cam=K.camera(40);return{scene,camera:cam,update(t,k){K.dolly(cam,k,from,to,look);cam.rotation.z=.003*Math.sin(t*.45);board.rotation.z=.002*Math.sin(t*.4);}};}
function landscapeScene(variation='plain'){
 const scene=K.outdoor({skyTop:'#8FB8C2',skyBottom:'#E9DDBF',fog:0xD8D0B7,fogNear:27,fogFar:78,grass:0x758B5B,sunPos:[-9,17,7],range:34});
 function h(x,z){return .1*Math.sin(x*.28)*Math.cos(z*.22)+.045*Math.sin((x+z)*.27);}
 const gg=new T.PlaneGeometry(76,82,44,46),p=gg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=-p.getY(i);p.setZ(i,h(x,z));}gg.computeVertexNormals();const ground=new T.Mesh(gg,new T.MeshStandardMaterial({color:0x758B5B,roughness:1,flatShading:true}));ground.rotation.x=-PI/2;ground.position.z=-1;ground.receiveShadow=true;scene.add(ground);
 function parcel(pts,color){const v=[];for(const a of pts)v.push(a[0],.25,a[1]);const ix=[];for(let i=1;i<pts.length-1;i++)ix.push(0,i,i+1);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({color,roughness:1,flatShading:true,side:T.DoubleSide}));scene.add(m);}
 const fs=[
 [[-18,-10],[-12,-11],[-9,-7],[-12,-3],[-18,-4],0x92915C],
 [[-10,-12],[-3,-13],[0,-9],[-3,-5],[-10,-6],0xA79A59],
 [[2,-11],[9,-12],[12,-8],[9,-4],[2,-5],0x839258],
 [[12,-8],[18,-9],[20,-4],[15,-2],[11,-3],0xA69B5C],
 [[-19,-14],[-13,-15],[-10,-11],[-13,-7],[-19,-8],0x82915B],
 [[-8,-13],[-2,-15],[1,-11],[-2,-7],[-8,-8],0xA69A58],
 [[4,-13],[10,-14],[13,-10],[10,-6],[4,-7],0x879454],
 [[14,-11],[19,-13],[21,-9],[18,-5],[13,-6],0xB09B58]
 ];
 for(const f of fs){const pts=f.slice(0,5);parcel(pts,f[5]);const cx=pts.reduce((a,q)=>a+q[0],0)/5,cz=pts.reduce((a,q)=>a+q[1],0)/5;for(let r=-2;r<=2;r++){const row=K.box(3.3,.018,.04,0xC1AD70,cx,.30,cz+r*.6);row.rotation.y=.06;row.castShadow=false;scene.add(row);}}
 function water(points,width,color,y=.31){const curve=new T.CatmullRomCurve3(points.map(q=>new T.Vector3(q[0],y,q[1])),false,'catmullrom',.35),N=88,v=[],ix=[];for(let i=0;i<=N;i++){const t=i/N,q=curve.getPoint(t),d=curve.getTangent(t),l=Math.hypot(d.x,d.z)||1,w=width*(.55+.45*Math.sin(PI*t*.5)),nx=-d.z/l,nz=d.x/l;v.push(q.x+nx*w/2,y,q.z+nz*w/2,q.x-nx*w/2,y,q.z-nz*w/2);if(i<N){let j=i*2;ix.push(j,j+2,j+1,j+1,j+2,j+3);}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({color,roughness:.42,side:T.DoubleSide}));scene.add(m);}
 water([[-23,1],[-15,2],[-8,1],[0,0],[8,-1],[16,-.5],[23,1]],1.0,0x4F91A0,.31);water([[-3,13],[-2,9],[-1,5],[0,2],[0,0]],.42,0x4F91A0,.31);
 for(const a of [[-21,-18,.85],[-17,-14,1.0],[-13,-17,.72],[-7,-15,.9],[1,-16,.8],[7,-15,1.0],[14,-16,.82],[20,-17,1.0],[-22,-7,.8],[-18,-6,.65],[18,-6,.85],[22,-4,.72]])scene.add(K.tree(a[0],a[1],a[2],42+Math.round(a[0]+24),[0x355B48,0x4D704C,0x627C52]));
 function hill(cx,cz,rx,rz,height,seed,color){const g=new T.PlaneGeometry(rx*2,rz*2,12,10),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),z=-a.getY(i),r=Math.sqrt((x/rx)**2+(z/rz)**2),v=Math.max(0,1-r);a.setZ(i,height*Math.pow(v,1.2)*(.8+.12*Math.sin((x+seed)*.7)+.08*Math.cos((z-seed)*.5)));}g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({color,roughness:1,flatShading:true,side:T.DoubleSide}));m.rotation.x=-PI/2;m.position.set(cx,0,cz);scene.add(m);}
 hill(-18,-24,11,9,3.5,2,0x82906A);hill(-2,-28,13,10,4,5,0x75845D);hill(15,-24,10,9,3.3,8,0x89916D);
 const cam=K.camera(44);const title=K.label(variation==='plain'?'GANGA PLAIN':'GEOGRAPHY · OPPORTUNITY',1,'#25313A','700 43px Georgia,serif');scene.add(title);function pin(s,y){const d=new T.Vector3();cam.getWorldDirection(d);const u=new T.Vector3(0,1,0).applyQuaternion(cam.quaternion).normalize();s.position.copy(cam.position).addScaledVector(d,10).addScaledVector(u,y);}return{scene,camera:cam,update(t,k){K.dolly(cam,k,[0,14,24],[0,12,21],[0,0,-3]);pin(title,3.35);}};
}
function forestScene(withElephant=false){const scene=K.outdoor({skyTop:'#79988D',skyBottom:'#DCCFAF',fog:0x879184,fogNear:18,fogFar:56,grass:0x4F704C,sunPos:[-7,15,5],range:25});scene.add(new T.HemisphereLight(0xC7D6C5,0x594932,.55));for(const a of [[-10,-8,1.6],[-7,-12,1.4],[-3,-9,1.7],[2,-13,1.5],[7,-9,1.8],[11,-14,1.4],[-13,-17,1.5],[0,-19,1.8],[14,-19,1.6],[-16,-4,1.2],[15,-4,1.4]])scene.add(K.tree(a[0],a[1],a[2],17+Math.round(a[0]+16),[0x294A3D,0x355B48,0x55714B]));
 const path=K.box(15,.07,2.1,0x94764D,0,.05,-12);path.rotation.y=-.2;scene.add(path);
 if(withElephant){const body=K.ball(.72,0x777D73,2,.95,-8,1);body.scale.set(1.4,1,1.8);scene.add(body);const head=K.ball(.42,0x858A80,2,1.05,-6.9,1);head.scale.set(1,1.1,.9);scene.add(head);const trunk=K.cyl(.11,.16,.75,0x777D73,2,.65,-6.4,6);trunk.rotation.x=-.25;scene.add(trunk);for(const x of [1.55,2.35])for(const z of [-8.5,-7.5])scene.add(K.box(.22,.8,.25,0x777D73,x,.4,z));const log=K.cyl(.14,.14,1.5,0x8D6B48,-2,.2,-8,7);log.rotation.z=PI/2;scene.add(log);}
 const cam=K.camera(49),title=K.label(withElephant?'FOREST RESOURCES':'BEYOND THE FIELDS',.9,'#F0E5CC','700 36px Georgia,serif');scene.add(title);function pin(s,y){const d=new T.Vector3();cam.getWorldDirection(d);const u=new T.Vector3(0,1,0).applyQuaternion(cam.quaternion).normalize();s.position.copy(cam.position).addScaledVector(d,9).addScaledVector(u,y);}return{scene,camera:cam,update(t,k){K.dolly(cam,k,[-1,3,12],[1,3.3,9],[0,1,-10]);pin(title,3.3);}};
}
function rajScene(){const scene=K.outdoor({skyTop:'#A8B8A6',skyBottom:'#E8C996',fog:0xD8C7A3,fogNear:23,fogFar:70,grass:0x687B51,sunPos:[-10,18,8],range:33});scene.add(new T.DirectionalLight(0xFFDCA0,1.0));
 function hill(cx,cz,rx,rz,h,seed,color){const g=new T.PlaneGeometry(rx*2,rz*2,14,12),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=-p.getY(i),r=Math.sqrt((x/rx)**2+(z/rz)**2),v=Math.max(0,1-r);p.setZ(i,h*Math.pow(v,1.15)*(.77+.14*Math.sin(x*.42+seed)+.10*Math.cos(z*.38-seed)));}g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({color,roughness:1,flatShading:true,side:T.DoubleSide}));m.rotation.x=-PI/2;m.position.set(cx,0,cz);m.receiveShadow=true;scene.add(m);}
 hill(-12,-7,9,10,5,1,0x687957);hill(-8,-17,11,8,5.5,4,0x7B875D);hill(4,-20,12,8,5,6,0x687A50);hill(14,-10,8,10,5.4,8,0x77835A);hill(12,5,8,9,4.1,10,0x66784F);hill(-10,7,8,9,4.2,12,0x78865B);
 const floor=new T.Mesh(new T.PlaneGeometry(28,25,24,22),new T.MeshStandardMaterial({color:0x7D895E,roughness:1,flatShading:true,side:T.DoubleSide}));floor.rotation.x=-PI/2;floor.position.y=.08;scene.add(floor);
 // Interpretive building masses vary in size and roof form. No specific historic architecture is asserted.
 const hs=[[-5,-4,1.3,.75,1,0],[-2.7,-5,.9,.6,.75,1],[.2,-4,1.5,.8,1.1,2],[3.5,-2.5,1.05,.65,.9,1],[-4.5,-.4,.85,.58,.7,2],[-1.4,-.2,1.45,.85,1,0],[1.5,.5,.9,.6,.8,1],[4.3,1.4,1.2,.7,.95,2],[-2.5,3,1,.65,.85,1],[1.2,3.7,1.5,.8,1.1,0],[5.4,4,.9,.58,.75,2],[-6,2.6,1.15,.7,.9,1]];const earth=[0xA77B50,0xB58A5B,0x94714F,0xC09A68];
 hs.forEach((a,i)=>{const [x,z,w,h,d,typ]=a,grp=new T.Group();grp.position.set(x,0,z);grp.rotation.y=(i%5-2)*.13;const b=K.box(w,h,d,earth[i%earth.length],0,h/2+.12,0);grp.add(b);if(typ===1){const roof=new T.Mesh(new T.ConeGeometry(Math.max(w,d)*.68,.42,5),new T.MeshStandardMaterial({color:0x806044,roughness:1,flatShading:true}));roof.position.y=h+.34;grp.add(roof);}else{const roof=K.box(w*1.1,.14,d*1.1,typ===0?0x775A43:0x896A4C,0,h+.21,0);roof.rotation.z=typ===0?.04:-.025;grp.add(roof);}scene.add(grp);});
 function walk(points,width){const v=[],ix=[];for(let i=0;i<points.length;i++){const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,nx=-dz/l,nz=dx/l;v.push(points[i][0]+nx*width/2,.18,points[i][1]+nz*width/2,points[i][0]-nx*width/2,.18,points[i][1]-nz*width/2);if(i<points.length-1){let j=i*2;ix.push(j,j+1,j+2,j+1,j+3,j+2);}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();scene.add(new T.Mesh(g,new T.MeshStandardMaterial({color:0xA88D61,roughness:1,side:T.DoubleSide})));}
 walk([[-7,5],[-5,3],[-3,1],[-1,-1],[1,-2],[3,-3],[5,-4]],.42);walk([[-5,3],[-3,3.5],[-1,3],[1,2],[3,1],[4,0]],.3);walk([[-3,1],[-4,-.5],[-4.5,-2],[-5,-4]],.3);walk([[1,-1],[1.2,.2],[1.5,.5]],.28);walk([[3,-3],[3.3,-1],[3.8,.4],[4.3,1.4]],.3);
 const cam=K.camera(45);const title=K.label('RAJAGRIHA · INTERPRETIVE SETTING',.82,'#25313A','700 34px Georgia,serif');scene.add(title);function panel(text,y){const c=document.createElement('canvas');c.width=960;c.height=100;const g=c.getContext('2d');g.fillStyle='rgba(232,216,181,.78)';g.fillRect(0,0,960,100);g.strokeStyle='#7C684B';g.lineWidth=3;g.strokeRect(2,2,956,96);g.fillStyle='#25313A';g.font='bold 22px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,480,50,930);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthTest:false,depthWrite:false}));s.scale.set(3.0,.34,1);scene.add(s);return s;}const q1=panel('BASIN AMONG HILLS · MAY HAVE OFFERED DEFENSIVE ADVANTAGES'),q2=panel('FORTIFICATION CHRONOLOGY DEBATED'),q3=panel('SETTLEMENT RECONSTRUCTION · INTERPRETIVE');
 function pin(s,y){const d=new T.Vector3();cam.getWorldDirection(d);const u=new T.Vector3(0,1,0).applyQuaternion(cam.quaternion).normalize();s.position.copy(cam.position).addScaledVector(d,9).addScaledVector(u,y);}return{scene,camera:cam,update(t,k){K.dolly(cam,k,[0,13,26],[0,10,20],[0,1,-1]);pin(title,3.45);pin(q1,2.7);pin(q2,2.15);pin(q3,-2.6);}};
}
function infoScene(mode='factors'){
 const base=mapScene(mode==='factors'?'factors':mode==='grain'?'resources':mode==='leaders'?'agency':'layers',[0,0,10.8],[0,0,10.2],[0,0,0]);const {scene,camera}=base;
 const cols=[0x87915D,0xA77B50,0x555B5D,0xD6AE5A];const objs=[];for(let i=0;i<3;i++){const x=(i-1)*1.15;const plate=K.box(.88,.12,.82,0xE9DDBF,x,.2,1.2);scene.add(plate);const icon=K.ball(.22,cols[i],x,.5,1.2,1);scene.add(icon);objs.push({plate,icon,x});}
 if(mode==='leaders'){for(let i=0;i<4;i++){const x=-1.55+i*1.03;const node=K.ball(.17,0xD6AE5A,x,.45,1.2,1);scene.add(node);objs.push({icon:node,x});}}
 return{scene,camera,update(t,k){base.update(t,k);for(let i=0;i<objs.length;i++){const o=objs[i];if(o.icon)o.icon.scale.setScalar(.35+.65*K.smooth(Math.max(0,Math.min(1,(t-i*.25)/.45))));if(o.plate)o.plate.position.y=.08+.12*K.smooth(Math.max(0,Math.min(1,(t-i*.2)/.4)));}}};
}
const makes=[
()=>mapScene('opening',[0,.1,11.2],[0,0,10.3],[0,0,0]),
()=>mapScene('rivals',[.45,0,10.7],[-.2,0,10.3],[0,0,0]),
()=>mapScene('gradual',[0,.2,10.8],[.1,-.1,9.3],[0,0,0]),
()=>mapScene('magadha',[0,0,11.0],[0,0,10.5],[0,0,0]),
()=>mapScene('why',[0,0,10.8],[0,-.1,10.5],[0,0,0]),
()=>infoScene('factors'),
()=>landscapeScene('plain'),
()=>infoScene('resources'),
()=>mapScene('locator',[0,0,11.2],[.4,-.1,8.5],[0,0,0]),
()=>landscapeScene('plain'),
()=>infoScene('grain'),
()=>forestScene(false),
()=>forestScene(true),
()=>mapScene('iron',[0,0,11.0],[.1,.1,10.5],[0,0,0]),
()=>rajScene(),
()=>infoScene('leaders'),
()=>mapScene('bimbisara',[0,0,10.6],[.2,0,9.7],[0,0,0]),
()=>mapScene('anga',[0,0,10.7],[.4,0,9.7],[0,0,0]),
()=>mapScene('conflict',[0,0,10.8],[0,.2,9.9],[0,0,0]),
()=>mapScene('vajji',[0,0,9.8],[0,0,9.2],[0,0,0]),
()=>mapScene('nanda',[0,0,10.7],[0,0,9.8],[0,0,0]),
()=>infoScene('layers'),
()=>mapScene('empire',[0,0,10.7],[0,0,9.8],[0,0,0]),
()=>mapScene('noCause',[0,0,10.2],[0,0,11],[0,0,0]),
()=>landscapeScene('plain'),
()=>infoScene('resources'),
()=>infoScene('leaders'),
()=>mapScene('closing',[0,0,10.2],[0,0,11],[0,0,0])
];
if(makes.length!==28||caps.length!==28)throw new Error('Expected exactly 28 shot definitions and captions');
for(let i=0;i<28;i++){const frames=Math.round(B[i+1]*30)-Math.round(B[i]*30);K.shot({dur:frames/30,setup(){return makes[i]();},caption:caps[i],hud:false,vignette:i===14||i===11||i===12});}
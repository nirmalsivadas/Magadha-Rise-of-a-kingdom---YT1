// Version 2 scene builders: richer relief, layered sets, and matched visual motifs; no V1 source is modified.
const K=KAZ,T=K.THREE,PI=Math.PI;
K.config({hud:false,capIn:.08,capOut:.18});
const capCss=document.createElement('style');capCss.textContent='#cap{font-size:calc(var(--u)*27px)!important;line-height:1.2!important;letter-spacing:.01em!important}';document.head.appendChild(capCss);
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
 const c=document.createElement('canvas');c.width=900;c.height=1600;const g=c.getContext('2d');
 const bg=g.createLinearGradient(0,0,0,1600);bg.addColorStop(0,'#EFE5CD');bg.addColorStop(1,'#D7C39B');g.fillStyle=bg;g.fillRect(0,0,900,1600);
 g.strokeStyle='#7C684B';g.lineWidth=3;g.strokeRect(30,30,840,1540);
 // Physically recognizable but deliberately generalized subcontinent base.
 g.fillStyle='rgba(83,146,157,.13)';g.fillRect(38,215,824,1320);
 g.beginPath();g.moveTo(170,456);g.lineTo(207,408);g.lineTo(270,388);g.lineTo(311,345);g.lineTo(382,322);g.lineTo(455,336);g.lineTo(530,326);g.lineTo(604,348);g.lineTo(676,372);g.lineTo(735,414);g.lineTo(786,458);g.lineTo(820,493);g.lineTo(813,527);g.lineTo(779,555);g.lineTo(748,603);g.lineTo(762,656);g.lineTo(744,716);g.lineTo(718,785);g.lineTo(698,858);g.lineTo(674,926);g.lineTo(648,1003);g.lineTo(620,1082);g.lineTo(592,1160);g.lineTo(555,1240);g.lineTo(520,1318);g.lineTo(483,1382);g.lineTo(450,1430);g.lineTo(425,1391);g.lineTo(402,1330);g.lineTo(374,1267);g.lineTo(348,1197);g.lineTo(320,1124);g.lineTo(293,1052);g.lineTo(268,982);g.lineTo(242,911);g.lineTo(220,843);g.lineTo(199,771);g.lineTo(177,710);g.lineTo(153,660);g.lineTo(129,626);g.lineTo(113,589);g.lineTo(119,551);g.lineTo(143,515);g.closePath();
 g.fillStyle='#C7B78F';g.fill();g.strokeStyle='#766449';g.lineWidth=4;g.stroke();
 // Relief bands: foothills, central uplands, and eastern highlands are graphic, not surveyed contours.
 for(let i=0;i<7;i++){g.beginPath();g.moveTo(286,424+i*16);g.bezierCurveTo(380,379+i*15,500,388+i*14,605,428+i*17);g.bezierCurveTo(655,444+i*15,691,458+i*15,720,478+i*14);g.strokeStyle=i<2?'rgba(103,112,89,.38)':'rgba(112,105,77,.20)';g.lineWidth=i<2?2.2:1.5;g.stroke();}
 for(const [x,y,r] of [[265,840,52],[335,902,35],[538,930,39],[566,1020,48],[310,1090,34],[477,1140,30]]){g.beginPath();g.ellipse(x,y,r,r*.48,-.3,0,2*PI);g.fillStyle='rgba(119,126,87,.12)';g.fill();}
 // Major rivers and tributaries are generalized present-day corridors; tributary courses are schematic.
 function river(points,w,label,x,y){g.beginPath();g.moveTo(points[0][0],points[0][1]);for(let i=1;i<points.length;i++){const p=points[i],prev=points[i-1];g.quadraticCurveTo((prev[0]+p[0])/2+(i%2?9:-8),(prev[1]+p[1])/2,p[0],p[1]);}g.strokeStyle='rgba(56,115,132,.18)';g.lineWidth=w+7;g.lineCap='round';g.stroke();g.strokeStyle='#4F91A0';g.lineWidth=w;g.stroke();g.fillStyle='#315F68';g.font='italic 19px Georgia';g.fillText(label,x,y);}
 river([[222,580],[277,605],[343,598],[398,626],[472,614],[536,631],[602,612],[676,620],[737,604]],8,'Ganga',458,597);
 river([[342,432],[356,474],[373,512],[397,551],[410,613]],4,'Yamuna',350,503);
 river([[154,475],[183,508],[204,541],[219,573],[240,597]],4,'Indus',153,512);
 river([[604,489],[624,526],[654,553],[681,581],[710,609]],4,'Brahmaputra · schematic',626,526);
 river([[478,712],[495,682],[509,651],[527,636]],3,'Son · schematic',488,697);
 // Approximate regional highlights are soft locator zones, not political borders.
 const zones={KOSALA:[497,584,37,24],VATSA:[424,656,31,23],VAJJI:[570,580,31,23],AVANTI:[322,793,38,27],MAGADHA:[559,671,36,25],ANGA:[646,663,33,24]};
 if(['gradual','magadha','why','factors','relief','resources','locator','agency','bimbisara','anga','conflict','vajji','nanda','layers','noCause'].includes(mode)){const [x,y,rx,ry]=zones.MAGADHA;g.beginPath();g.ellipse(x,y,rx,ry,-.15,0,2*PI);g.fillStyle='rgba(214,174,90,.42)';g.fill();g.strokeStyle='#A87922';g.lineWidth=2;g.stroke();g.fillStyle='#755416';g.font='bold 18px Arial';g.textAlign='center';g.fillText('MAGADHA · approximate',x,y+5);}
 if(mode==='opening'||mode==='rivals'){
  // Textual index intentionally detached from geography; dots are symbolic, not locations.
  const x=72,y=876;g.fillStyle='rgba(255,250,235,.94)';g.fillRect(x,y,268,278);g.strokeStyle='#7C684B';g.lineWidth=2;g.strokeRect(x,y,268,278);g.fillStyle='#25313A';g.font='bold 17px Arial';g.textAlign='center';g.fillText('16 TEXTUAL POLITIES',x+134,y+29);
  for(let i=0;i<16;i++){g.beginPath();g.arc(x+48+(i%4)*58,y+78+Math.floor(i/4)*43,7,0,2*PI);g.fillStyle=i===10?'#D6AE5A':'#647A68';g.fill();}g.fillStyle='#6A604D';g.font='14px Arial';g.fillText('symbols · not locations',x+134,y+258);
 }
 if(mode==='rivals'){g.font='bold 17px Arial';g.textAlign='center';for(const n of ['KOSALA','VATSA','VAJJI','AVANTI','MAGADHA']){const z=zones[n];g.fillStyle=n==='MAGADHA'?'#755416':'#25313A';g.fillText(n,z[0],z[1]+z[3]+18);}g.fillStyle='#315F68';g.font='italic 14px Georgia';g.fillText('VAJJI · CONFEDERACY',586,620);}
 if(mode==='locator'){g.fillStyle='#25313A';g.font='bold 18px Arial';g.textAlign='left';g.fillText('Magadha core · approximate',546,715);g.font='15px Arial';g.fillText('modern Bihar for orientation',546,740);}
 if(mode==='anga'){g.fillStyle='#25313A';g.font='bold 18px Arial';g.textAlign='center';g.fillText('ANGA · CAMPA',666,690);g.fillStyle='#6A604D';g.font='italic 14px Georgia';g.fillText('literary account · broad expansion',660,715);}
 if(mode==='bimbisara'){g.strokeStyle='#8B744D';g.lineWidth=3;g.beginPath();g.moveTo(557,670);g.quadraticCurveTo(505,612,493,584);g.stroke();g.fillStyle='#6A604D';g.font='italic 14px Georgia';g.textAlign='center';g.fillText('alliance · literary tradition',506,630);}
 if(mode==='conflict'||mode==='vajji'){g.beginPath();g.ellipse(572,580,45,35,-.2,0,2*PI);g.strokeStyle='#4F91A0';g.setLineDash([5,5]);g.lineWidth=2;g.stroke();g.setLineDash([]);g.fillStyle='#25313A';g.font='bold 18px Arial';g.textAlign='center';g.fillText('VAJJI',572,584);for(let i=0;i<6;i++){g.beginPath();g.arc(555+(i%3)*17,600+Math.floor(i/3)*12,3,0,2*PI);g.fillStyle='#4F91A0';g.fill();}}
 if(mode==='empire'||mode==='closing'){
  // Limited, diffuse regional sphere stays separate from localized Magadha core.
  g.beginPath();g.moveTo(458,604);g.bezierCurveTo(500,575,610,580,672,628);g.bezierCurveTo(694,673,670,744,628,777);g.bezierCurveTo(558,805,470,764,447,710);g.closePath();g.fillStyle='rgba(214,174,90,.16)';g.fill();g.setLineDash([7,6]);g.strokeStyle='#A87922';g.lineWidth=2.5;g.stroke();g.setLineDash([]);g.beginPath();g.ellipse(559,671,20,15,-.15,0,2*PI);g.fillStyle='#D6AE5A';g.fill();g.strokeStyle='#8E641B';g.stroke();g.fillStyle='#25313A';g.font='bold 15px Arial';g.textAlign='center';g.fillText('MAGADHA CORE',564,709);g.fillText('WIDER MAURYAN SPHERE · APPROXIMATE',564,823);g.fillStyle='#6A604D';g.font='italic 13px Georgia';g.fillText('limited regional overlay · no exact frontier',564,846);g.fillText('later capital: Pataliputra',564,734);
 }
 if(mode==='iron'){g.fillStyle='#555B5D';g.beginPath();g.moveTo(219,996);g.lineTo(242,964);g.lineTo(269,978);g.lineTo(283,1013);g.lineTo(257,1037);g.lineTo(225,1025);g.closePath();g.fill();g.fillStyle='#25313A';g.font='bold 16px Arial';g.textAlign='center';g.fillText('IRON ACCESS',252,1060);g.fillStyle='#6A604D';g.font='italic 13px Georgia';g.fillText('neighboring regions · role debated',252,1081);}
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;return tx;
}
function mapScene(mode,from=[0,0,10.8],to=[0,0,10.2],look=[0,0,0]){const scene=new T.Scene();scene.background=new T.Color('#17232D');scene.add(new T.AmbientLight(0xffffff,1.05));const key=new T.PointLight(0xFFE1AA,1.1,24);key.position.set(-3,5,7);scene.add(key);scene.add(K.box(4.7,8.15,.2,0x9B704A,0,0,-.24));const board=new T.Mesh(new T.PlaneGeometry(4.5,8),new T.MeshBasicMaterial({map:drawMap(mode)}));board.position.z=-.12;scene.add(board);const cam=K.camera(40);return{scene,camera:cam,update(t,k){K.dolly(cam,k,from,to,look);cam.rotation.z=.003*Math.sin(t*.45);board.rotation.z=.002*Math.sin(t*.4);}};}
function landscapeScene(variation='plain'){
 const scene=K.outdoor({skyTop:'#91B6BD',skyBottom:'#E9DDBF',fog:0xD8D0B7,fogNear:30,fogFar:92,grass:0x758B5B,sunPos:[-9,19,8],range:38});
 function terrain(x,z){return .22*Math.sin(x*.18)*Math.cos(z*.14)+.11*Math.sin((x+z)*.23)+.08*Math.cos(x*.34-z*.12);}
 const gg=new T.PlaneGeometry(82,92,60,64),pa=gg.attributes.position;for(let i=0;i<pa.count;i++){const x=pa.getX(i),z=-pa.getY(i);pa.setZ(i,terrain(x,z));}gg.computeVertexNormals();const ground=new T.Mesh(gg,new T.MeshStandardMaterial({color:0x758B5B,roughness:1,flatShading:true}));ground.rotation.x=-PI/2;ground.position.z=-2;ground.receiveShadow=true;scene.add(ground);
 // Low distant ridges and a broken tree line create three readable depth planes.
 function ridge(cx,cz,rx,rz,h,color,seed){const geom=new T.PlaneGeometry(rx*2,rz*2,18,12),p=geom.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=-p.getY(i),r=Math.sqrt((x/rx)**2+(z/rz)**2),v=Math.max(0,1-r);p.setZ(i,h*Math.pow(v,1.1)*(.8+.15*Math.sin(x*.31+seed)+.07*Math.cos(z*.37)));}geom.computeVertexNormals();const m=new T.Mesh(geom,new T.MeshStandardMaterial({color,roughness:1,flatShading:true,side:T.DoubleSide}));m.rotation.x=-PI/2;m.position.set(cx,0,cz);scene.add(m);}ridge(-18,-29,17,13,3.3,0x88916E,2);ridge(6,-34,20,14,4,0x78865F,5);ridge(25,-27,13,11,3.1,0x929674,8);
 function parcel(points,color){const vertices=[];for(const [x,z] of points)vertices.push(x,.20+terrain(x,z),z);const idx=[];for(let i=1;i<points.length-1;i++)idx.push(0,i,i+1);const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geom.setIndex(idx);geom.computeVertexNormals();scene.add(new T.Mesh(geom,new T.MeshStandardMaterial({color,roughness:1,flatShading:true,side:T.DoubleSide})));}
 const patches=[
 [[-25,1],[-20,-4],[-14,-5],[-10,-1],[-13,5],[-22,6]], [[-12,-2],[-8,-7],[-2,-7],[1,-2],[-3,4],[-10,4]], [[3,-5],[9,-9],[15,-7],[17,-1],[12,4],[5,2]], [[18,-4],[23,-8],[28,-5],[29,1],[24,4],[18,2]],
 [[-23,9],[-17,6],[-11,8],[-9,14],[-14,18],[-22,16]], [[-8,8],[-3,5],[4,7],[6,13],[1,18],[-6,16]], [[8,7],[14,4],[20,7],[21,13],[15,18],[9,15]], [[23,8],[28,5],[32,9],[31,15],[26,18],[22,14]],
 [[-20,20],[-14,17],[-8,20],[-7,25],[-13,28],[-19,26]], [[-5,21],[1,18],[7,21],[8,27],[2,30],[-4,27]], [[11,20],[17,17],[23,20],[23,26],[17,29],[11,26]], [[27,20],[32,18],[35,22],[34,28],[29,29],[26,25]]];
 const colors=[0x92915C,0xA79A59,0x839258,0xA69B5C,0x82915B,0xA69A58,0x879454,0xB09B58,0x92945D,0x8C995C,0xA9A05E,0x7E8F58];
 patches.forEach((pts,i)=>{parcel(pts,colors[i]);const cx=pts.reduce((a,q)=>a+q[0],0)/pts.length,cz=pts.reduce((a,q)=>a+q[1],0)/pts.length;for(let r=-3;r<=3;r++){const row=K.box(pts.length>5?3.2:2.6,.025,.035,(i%3===0?0xC1AD70:0xB2A66A),cx,.26,cz+r*.53);row.rotation.y=(i%4-1.5)*.055;scene.add(row);}});
 // Field bunds and crop beds are deliberately irregular and low-contrast.
 for(const [x,z,sx,sz] of [[-18,12,1,1],[-1,12,.8,1],[15,10,1.2,.8],[26,12,.7,1],[-15,24,.7,1],[5,24,1,1]]){const berm=K.box(5*sx,.06,.10,0x857B51,x,.28,z);berm.rotation.y=.12;scene.add(berm);}
 function water(points,width,color,y=.34){const curve=new T.CatmullRomCurve3(points.map(q=>new T.Vector3(q[0],y+terrain(q[0],q[2]),q[2])),false,'catmullrom',.45),N=120,v=[],idx=[];for(let i=0;i<=N;i++){const t=i/N,p=curve.getPoint(t),d=curve.getTangent(t),l=Math.hypot(d.x,d.z)||1,w=width*(.72+.28*Math.sin(PI*t)),nx=-d.z/l,nz=d.x/l;v.push(p.x+nx*w/2,p.y,p.z+nz*w/2,p.x-nx*w/2,p.y,p.z-nz*w/2);if(i<N){const j=i*2;idx.push(j,j+2,j+1,j+1,j+2,j+3);}}const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(v,3));geom.setIndex(idx);geom.computeVertexNormals();const mesh=new T.Mesh(geom,new T.MeshStandardMaterial({color,roughness:.3,metalness:.05,side:T.DoubleSide}));scene.add(mesh);return mesh;}
 const river=water([[-36,0,1],[-27,0,3],[-17,0,2],[-8,0,-1],[2,0,-3],[12,0,-2],[23,0,0],[36,0,-2]],.72,0x4F91A0);
 const tributary=water([[-3,0,21],[-1,0,14],[1,0,8],[0,0,3],[-2,0,0]],.30,0x5A9AA5); // schematic confluence, not a named ancient course
 const treePositions=[[-31,-11,1.1],[-27,-14,.8],[-19,-15,.9],[-5,-17,.8],[7,-18,1.1],[18,-17,.75],[29,-13,1],[-31,12,.8],[-28,20,1],[-7,25,.8],[4,31,1],[20,25,.8],[30,20,1],[-31,3,.65],[32,2,.75]];
 const trees=[];treePositions.forEach((a,i)=>{const tr=K.tree(a[0],a[1],a[2],i+21,[0x355B48,0x4D704C,0x627C52,0x718454]);scene.add(tr);trees.push(tr);});
 const cam=K.camera(43),title=K.label(variation==='plain'?'GANGA PLAIN':'GEOGRAPHY · OPPORTUNITY',1,'#25313A','700 41px Georgia,serif');scene.add(title);
 function pin(s,y){const d=new T.Vector3();cam.getWorldDirection(d);const u=new T.Vector3(0,1,0).applyQuaternion(cam.quaternion).normalize();s.position.copy(cam.position).addScaledVector(d,10).addScaledVector(u,y);}
 return{scene,camera:cam,update(t,k){K.dolly(cam,k,[0,16,28],[1.6,12,22],[0,0,-4]);pin(title,3.35);river.position.y=.012*Math.sin(t*1.3);tributary.position.y=.012*Math.sin(t*1.1+.4);trees.forEach((tr,i)=>{tr.rotation.z=.008*Math.sin(t*1.4+i);});}};
}
function forestScene(withElephant=false){
 const scene=K.outdoor({skyTop:'#7F9B90',skyBottom:'#DCCFAF',fog:0x819084,fogNear:19,fogFar:62,grass:0x4F704C,sunPos:[-8,17,6],range:28});scene.add(new T.HemisphereLight(0xC7D6C5,0x594932,.7));
 const positions=[[-15,-10,1.7],[-12,-16,1.5],[-8,-12,1.4],[-5,-19,1.8],[-1,-14,1.55],[3,-20,1.8],[7,-14,1.45],[11,-19,1.8],[15,-12,1.5],[-18,-4,1.3],[18,-5,1.45],[-13,2,1.0],[14,3,1.15],[-4,-27,1.5],[5,-29,1.6],[-21,-22,1.2],[21,-23,1.3]];
 const trees=[];positions.forEach((a,i)=>{const tr=K.tree(a[0],a[1],a[2],i+32,[0x294A3D,0x355B48,0x55714B,0x647A4B]);scene.add(tr);trees.push(tr);});
 // Low understory gives the forest floor depth without filling the frame with clutter.
 for(const [x,z,s] of [[-17,-12,.8],[-10,-7,.65],[-5,-16,.7],[2,-10,.6],[8,-8,.75],[13,-17,.7],[-15,1,.55],[17,2,.6]]){const b=K.ball(.42,0x526D45,x,.28,z,8);b.scale.set(1.5,.6,1.2);scene.add(b);}
 const path=K.box(17,.045,1.6,0x94764D,0,.045,-12);path.rotation.y=-.25;scene.add(path);
 let elephant=null,legs=[],trunk=null;if(withElephant){const group=new T.Group();group.position.set(2,0,-8);scene.add(group);const body=K.ball(.78,0x777D73,0,1.05,0,2);body.scale.set(1.25,.9,1.65);group.add(body);const head=K.ball(.48,0x858A80,0,.98,1.22,1);head.scale.set(.9,1.05,.85);group.add(head);for(const side of [-1,1]){const ear=K.ball(.34,0x777D73,side*.48,.98,1.02,1);ear.scale.set(.35,.75,.14);group.add(ear);const tusk=K.cyl(.045,.09,.42,0xD8CBAA,side*.26,.68,1.72,7);tusk.rotation.x=-.45;group.add(tusk);}trunk=K.cyl(.105,.15,.8,0x777D73,0,.52,1.75,8);trunk.rotation.x=.1;group.add(trunk);for(const x of [-.48,.48])for(const z of [-.8,.88]){const leg=K.cyl(.16,.2,.72,0x777D73,x,.38,z,7);group.add(leg);legs.push(leg);}elephant=group;}
 const cam=K.camera(49),title=K.label(withElephant?'FOREST RESOURCES':'BEYOND THE FIELDS',.9,'#F0E5CC','700 36px Georgia,serif');scene.add(title);function pin(s,y){const d=new T.Vector3();cam.getWorldDirection(d);const u=new T.Vector3(0,1,0).applyQuaternion(cam.quaternion).normalize();s.position.copy(cam.position).addScaledVector(d,9).addScaledVector(u,y);}
 return{scene,camera:cam,update(t,k){K.dolly(cam,k,[-1,3.4,13],[1.2,3.6,9],[0,1,-10]);pin(title,3.3);trees.forEach((tr,i)=>{tr.rotation.z=.006*Math.sin(t*1.6+i*.8);});if(elephant){elephant.position.z=-8+.35*t;elephant.rotation.y=.025*Math.sin(t*1.1);legs.forEach((leg,i)=>{leg.rotation.x=.12*Math.sin(t*5+(i%2)*PI);});if(trunk)trunk.rotation.x=.12*Math.sin(t*2.4);}}};
}
function rajScene(){
 const scene=K.outdoor({skyTop:'#9AAEA6',skyBottom:'#E8C996',fog:0xD8C7A3,fogNear:27,fogFar:88,grass:0x687B51,sunPos:[-11,20,8],range:38});scene.add(new T.DirectionalLight(0xFFDCA0,1.2));
 function hill(cx,cz,rx,rz,h,seed,color){const g=new T.PlaneGeometry(rx*2,rz*2,20,18),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=-p.getY(i),r=Math.sqrt((x/rx)**2+(z/rz)**2),v=Math.max(0,1-r);p.setZ(i,h*Math.pow(v,1.18)*(.74+.16*Math.sin(x*.37+seed)+.1*Math.cos(z*.31-seed)));}g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({color,roughness:1,flatShading:true,side:T.DoubleSide}));m.rotation.x=-PI/2;m.position.set(cx,0,cz);scene.add(m);return m;}
 // Overlapping ridges shape a basin; open saddles leave the horizon legible.
 hill(-17,-14,13,12,7,1,0x647653);hill(-10,-27,15,11,6.2,4,0x7B875D);hill(7,-30,16,12,7.1,6,0x687A50);hill(18,-14,12,13,6.4,8,0x77835A);hill(16,5,12,12,5.4,10,0x66784F);hill(-15,7,13,12,5.7,12,0x78865B);hill(0,20,10,10,3.2,14,0x87916A);
 const floorGeom=new T.PlaneGeometry(34,35,32,30),fp=floorGeom.attributes.position;for(let i=0;i<fp.count;i++){const x=fp.getX(i),z=-fp.getY(i);fp.setZ(i,.16*Math.sin(x*.31)*Math.cos(z*.25)+.06*Math.sin((x+z)*.4));}floorGeom.computeVertexNormals();const floor=new T.Mesh(floorGeom,new T.MeshStandardMaterial({color:0x7D895E,roughness:1,flatShading:true,side:T.DoubleSide}));floor.rotation.x=-PI/2;floor.position.set(0,.1,0);scene.add(floor);
 // Small varied building masses are explicitly interpretive; no named architectural type is asserted.
 const houses=[[-6,-7,1.15,.72,1.0,0],[-3.8,-8,.8,.58,.78,1],[-.8,-7,1.45,.78,1.1,2],[2.6,-5.8,.95,.62,.82,1],[5,-4,1.25,.7,.96,2],[-5,-2.4,.9,.56,.72,2],[-1.8,-1.2,1.35,.82,1.05,0],[1.5,.2,.82,.55,.7,1],[4,1.4,1.1,.65,.9,2],[-3,3.4,1.05,.64,.85,1],[.1,4,1.4,.76,1.05,0],[3.6,5,1,.6,.8,1],[6,3.8,.86,.54,.7,2]];const earth=[0xA77B50,0xB58A5B,0x94714F,0xC09A68];
 houses.forEach((a,i)=>{const [x,z,w,h,d,typ]=a,grp=new T.Group();grp.position.set(x,0,z);grp.rotation.y=(i%5-2)*.13;const wall=K.box(w,h,d,earth[i%earth.length],0,h/2+.12,0);grp.add(wall);if(typ===1){const roof=new T.Mesh(new T.ConeGeometry(Math.max(w,d)*.67,.46,5),new T.MeshStandardMaterial({color:0x806044,roughness:1,flatShading:true}));roof.position.y=h+.38;grp.add(roof);}else{const roof=K.box(w*1.08,.18,d*1.08,typ===0?0x775A43:0x896A4C,0,h+.25,0);roof.rotation.z=typ===0?.04:-.03;grp.add(roof);if(typ===0){for(const sx of [-.35,.35]){const post=K.box(.055,h*.8,.06,0x5B493A,sx,h*.42,d*.51);grp.add(post);}}}scene.add(grp);});
 function walk(points,width){const v=[],idx=[];for(let i=0;i<points.length;i++){const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz)||1,nx=-dz/len,nz=dx/len;v.push(points[i][0]+nx*width/2,.19,points[i][1]+nz*width/2,points[i][0]-nx*width/2,.19,points[i][1]-nz*width/2);if(i<points.length-1){const j=i*2;idx.push(j,j+1,j+2,j+1,j+3,j+2);}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx);g.computeVertexNormals();scene.add(new T.Mesh(g,new T.MeshStandardMaterial({color:0xA88D61,roughness:1,side:T.DoubleSide})));}
 walk([[-9,7],[-6,5],[-4,3],[-2,1],[0,-1],[2,-2],[4,-3],[7,-5]],.36);walk([[-6,5],[-4,5.5],[-2,5],[0,4],[2,3],[4,2],[6,1]],.27);walk([[-2,1],[-4,-.6],[-5,-2.5],[-5.5,-5]],.24);walk([[2,-2],[2.4,-.4],[2.8,1.2],[3.6,2.7]],.25);walk([[-4,3],[-2,3.8],[.1,4],[2,4.1]],.22);
 const trees=[];for(const [x,z,s] of [[-10,-12,1.2],[9,-10,.95],[-9,2,.8],[9,8,1.1],[-8,12,.9],[8,-20,1.3],[-18,3,1.5],[17,12,1.4]]){const tr=K.tree(x,z,s,70+Math.round(x+20),[0x355B48,0x4D704C,0x627C52]);scene.add(tr);trees.push(tr);}
 const cam=K.camera(44),title=K.label('RAJAGRIHA · INTERPRETIVE SETTING',.82,'#25313A','700 34px Georgia,serif');scene.add(title);
 function panel(text){const c=document.createElement('canvas');c.width=1000;c.height=84;const g=c.getContext('2d');g.fillStyle='rgba(232,216,181,.88)';g.fillRect(0,0,1000,84);g.strokeStyle='#7C684B';g.lineWidth=2;g.strokeRect(2,2,996,80);g.fillStyle='#25313A';g.font='bold 20px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(text,500,42,970);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const spr=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthTest:false,depthWrite:false}));spr.scale.set(2.55,.22,1);scene.add(spr);return spr;}
 const q1=panel('BASIN AMONG HILLS · MAY HAVE OFFERED DEFENSIVE ADVANTAGES'),q2=panel('FORTIFICATION CHRONOLOGY DEBATED'),q3=panel('SETTLEMENT RECONSTRUCTION · INTERPRETIVE');
 function pin(s,y){const d=new T.Vector3();cam.getWorldDirection(d);const u=new T.Vector3(0,1,0).applyQuaternion(cam.quaternion).normalize();s.position.copy(cam.position).addScaledVector(d,9).addScaledVector(u,y);}
 return{scene,camera:cam,update(t,k){K.dolly(cam,k,[0,15,29],[.6,10,21],[0,1,-2]);trees.forEach((tr,i)=>{tr.rotation.z=.004*Math.sin(t+i);});pin(title,3.45);pin(q1,2.83);pin(q2,2.42);pin(q3,-2.75);}};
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

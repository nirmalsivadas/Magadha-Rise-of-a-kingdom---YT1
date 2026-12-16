const K = KAZ, T = K.THREE;
K.config({ hud: false, capIn: .08, capOut: .18 });
function mapCanvas(kind) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920;
  const g = c.getContext('2d');
  g.fillStyle = '#E8D8B5'; g.fillRect(0,0,c.width,c.height);
  const wash = g.createLinearGradient(0,0,1080,1920);
  wash.addColorStop(0,'rgba(255,250,228,.6)'); wash.addColorStop(1,'rgba(161,123,80,.17)');
  g.fillStyle = wash; g.fillRect(0,0,1080,1920);
  g.strokeStyle='rgba(111,88,57,.15)'; g.lineWidth=2;
  for(let i=0;i<10;i++){ g.beginPath(); g.ellipse(520,910,250+i*42,150+i*34,-.12,0,Math.PI*2); g.stroke(); }
  g.strokeStyle='#7C684B'; g.lineWidth=3; g.strokeRect(42,42,996,1836);
  g.fillStyle='#25313A'; g.textAlign='center'; g.font='600 28px Georgia,serif'; g.fillText('HISTORICAL GEOGRAPHY  ·  SCHEMATIC',540,116);
  if(kind==='opening') drawOpening(g); else drawEmpire(g);
  const tex = new T.CanvasTexture(c); tex.colorSpace=T.SRGBColorSpace;
  return tex;
}
function river(g, pts, width, color='#4F91A0') {
  g.beginPath(); g.moveTo(pts[0][0],pts[0][1]);
  for(let i=1;i<pts.length;i++) g.lineTo(pts[i][0],pts[i][1]);
  g.strokeStyle=color; g.lineWidth=width; g.lineCap='round'; g.lineJoin='round'; g.stroke();
}
function drawOpening(g) {
  g.fillStyle='#25313A'; g.font='bold 48px Georgia,serif'; g.textAlign='center'; g.fillText('MAHAJANAPADA LANDSCAPE',540,238);
  g.fillStyle='#6A604D'; g.font='30px Arial,sans-serif'; g.fillText('NORTHERN INDIA  ·  APPROXIMATE LOCATIONS',540,292);
  // Soft relief wash across the Ganga plain; no fixed state borders.
  g.beginPath(); g.moveTo(115,560); g.bezierCurveTo(330,410,690,470,960,630); g.bezierCurveTo(930,950,780,1250,550,1435); g.bezierCurveTo(365,1300,180,1030,115,560); g.closePath(); g.fillStyle='#D9C9A4'; g.fill();
  g.strokeStyle='rgba(78,89,79,.24)'; g.lineWidth=4;
  for(let j=0;j<6;j++){ g.beginPath(); g.ellipse(570,900,180+j*50,210+j*30,.25,0,Math.PI*2); g.stroke(); }
  // Approximate polity washes: intentionally soft-edged and non-cartographic.
  const regions=[
    {n:'KOSALA',p:[[300,610],[505,570],[560,780],[360,830]],c:'rgba(117,139,91,.38)',x:420,y:700},
    {n:'VATSA',p:[[300,850],[505,820],[565,1000],[355,1040]],c:'rgba(167,123,80,.26)',x:430,y:930},
    {n:'AVANTI',p:[[155,1090],[330,1065],[385,1260],[210,1320]],c:'rgba(117,139,91,.30)',x:267,y:1180},
    {n:'VAJJI',p:[[620,600],[820,590],[870,790],[655,820]],c:'rgba(79,145,160,.20)',x:745,y:690}
  ];
  regions.forEach(r=>{g.beginPath();g.moveTo(...r.p[0]);r.p.slice(1).forEach(p=>g.lineTo(...p));g.closePath();g.fillStyle=r.c;g.fill();g.setLineDash([10,10]);g.strokeStyle='rgba(70,75,67,.55)';g.lineWidth=2;g.stroke();g.setLineDash([]);g.fillStyle='#25313A';g.font='bold 30px Arial,sans-serif';g.textAlign='center';g.fillText(r.n,r.x,r.y);});
  g.beginPath();g.moveTo(600,835);g.lineTo(815,810);g.lineTo(850,1030);g.lineTo(650,1065);g.closePath();g.fillStyle='rgba(214,174,90,.65)';g.fill();g.strokeStyle='#A87922';g.lineWidth=5;g.stroke();
  river(g,[[90,810],[290,755],[490,850],[700,790],[900,780],[1030,740]],18);
  river(g,[[590,480],[615,560],[620,670],[635,790],[660,850]],9,'#689BA3');
  river(g,[[855,1300],[820,1200],[790,1120],[770,1040],[760,1010]],11,'#689BA3');
  g.fillStyle='#315F68';g.font='italic 28px Georgia,serif';g.textAlign='left';g.fillText('GANGA',165,780);
  g.fillText('Gandak',590,560);g.fillText('Son',825,1190);
  g.fillStyle='#755416';g.font='bold 34px Georgia,serif';g.textAlign='center';g.fillText('MAGADHA',730,945);
  g.fillStyle='#25313A';g.font='24px Arial,sans-serif';g.fillText('approximate core',730,980);
  g.fillStyle='#25313A';g.font='bold 28px Arial,sans-serif';g.fillText('N',940,405);
  g.strokeStyle='#25313A';g.lineWidth=3;g.beginPath();g.moveTo(940,455);g.lineTo(940,425);g.stroke();
  g.fillStyle='#25313A';g.font='28px Arial,sans-serif';g.textAlign='center';g.fillText('Selected polities; historical boundaries are approximate.',540,1690);
  g.font='22px Arial,sans-serif';g.fillStyle='#6A604D';g.fillText('Textual list · schematic rivers and locations · not to scale',540,1738);
}
function drawEmpire(g) {
  g.fillStyle='#25313A';g.font='bold 68px Georgia,serif';g.textAlign='center';g.fillText('FROM MAGADHA',540,238);
  g.fillText('TO A WIDER EMPIRE',540,315);
  // Stylized subcontinental landform, without a precise frontier.
  g.beginPath();g.moveTo(250,470);g.lineTo(430,390);g.lineTo(660,410);g.lineTo(860,525);g.lineTo(945,700);g.lineTo(910,950);g.lineTo(800,1185);g.lineTo(680,1485);g.lineTo(585,1615);g.lineTo(495,1420);g.lineTo(390,1235);g.lineTo(250,1030);g.lineTo(150,820);g.lineTo(175,620);g.closePath();
  g.fillStyle='#C6B58D';g.fill();g.strokeStyle='#75654B';g.lineWidth=5;g.stroke();
  // Broad, translucent sphere is illustrative, not an exact political boundary.
  g.beginPath();g.moveTo(225,650);g.bezierCurveTo(380,490,700,500,850,675);g.bezierCurveTo(910,845,790,1080,700,1240);g.bezierCurveTo(560,1320,380,1160,250,1010);g.closePath();
  g.fillStyle='rgba(214,174,90,.43)';g.fill();g.setLineDash([16,12]);g.strokeStyle='#A87922';g.lineWidth=5;g.stroke();g.setLineDash([]);
  river(g,[[180,760],[340,700],[500,760],[710,690],[900,720],[1000,685]],15);
  // Magadha focus within the broader sphere.
  g.beginPath();g.ellipse(740,740,78,58,-.2,0,Math.PI*2);g.fillStyle='#D6AE5A';g.fill();g.strokeStyle='#8E641B';g.lineWidth=5;g.stroke();
  g.fillStyle='#25313A';g.textAlign='center';g.font='bold 34px Arial,sans-serif';g.fillText('MAGADHA',740,860);
  g.font='28px Arial,sans-serif';g.fillText('Pataliputra',740,900);
  g.fillStyle='#315F68';g.font='italic 27px Georgia,serif';g.fillText('Ganga',440,700);
  g.fillStyle='#25313A';g.font='bold 33px Arial,sans-serif';g.fillText('MAURYAN SPHERE',540,1130);
  g.font='25px Arial,sans-serif';g.fillText('Magadha as political foundation',540,1180);
  g.fillStyle='#25313A';g.font='26px Arial,sans-serif';g.fillText('Schematic reach · not a precise border map',540,1740);
}
const scene=new T.Scene(); scene.background=new T.Color('#17232D');
scene.add(new T.AmbientLight(0xffffff,1.2));
scene.add(K.box(4.42,7.63,.16,0xA77B50,0,0,-.22));
const board=new T.Mesh(new T.PlaneGeometry(4.28,7.48),new T.MeshBasicMaterial({map:mapCanvas('opening')}));
board.position.z=-.10; scene.add(board);
const cam=K.camera(38); cam.position.set(0,0,10.9); cam.lookAt(0,0,0);
K.shot({dur:4,setup(){return {scene,camera:cam,update(t,k){cam.position.z=10.9-.28*k;cam.lookAt(0,0,0);board.rotation.z=.008*Math.sin(t*.5);}}},hud:false,vignette:false});




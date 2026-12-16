const K=KAZ,T=K.THREE;
K.config({hud:false});
function mapCanvas() {
 const c=document.createElement('canvas');c.width=1080;c.height=1920;const g=c.getContext('2d');
 g.fillStyle='#E8D8B5';g.fillRect(0,0,1080,1920);
 const grad=g.createLinearGradient(0,0,900,1900);grad.addColorStop(0,'rgba(255,250,228,.62)');grad.addColorStop(1,'rgba(161,123,80,.20)');g.fillStyle=grad;g.fillRect(0,0,1080,1920);
 g.strokeStyle='#7C684B';g.lineWidth=3;g.strokeRect(42,42,996,1836);
 g.fillStyle='#25313A';g.textAlign='center';g.font='600 28px Georgia,serif';g.fillText('HISTORICAL GEOGRAPHY  ·  SCHEMATIC',540,116);
 g.font='bold 66px Georgia,serif';g.fillText('FROM MAGADHA',540,238);g.fillText('TO A WIDER EMPIRE',540,315);
 // Stylized subcontinental landform; not a surveyed imperial border.
 g.beginPath();g.moveTo(250,470);g.lineTo(430,390);g.lineTo(660,410);g.lineTo(860,525);g.lineTo(945,700);g.lineTo(910,950);g.lineTo(800,1185);g.lineTo(680,1485);g.lineTo(585,1615);g.lineTo(495,1420);g.lineTo(390,1235);g.lineTo(250,1030);g.lineTo(150,820);g.lineTo(175,620);g.closePath();g.fillStyle='#C6B58D';g.fill();g.strokeStyle='#75654B';g.lineWidth=5;g.stroke();
 // Broad soft sphere with dashed edge to avoid implying exact borders.
 g.beginPath();g.moveTo(225,650);g.bezierCurveTo(380,490,700,500,850,675);g.bezierCurveTo(910,845,790,1080,700,1240);g.bezierCurveTo(560,1320,380,1160,250,1010);g.closePath();g.fillStyle='rgba(214,174,90,.43)';g.fill();g.setLineDash([16,12]);g.strokeStyle='#A87922';g.lineWidth=5;g.stroke();g.setLineDash([]);
 g.beginPath();g.moveTo(180,760);g.bezierCurveTo(340,700,500,760,710,690);g.bezierCurveTo(830,665,920,720,1000,685);g.strokeStyle='#4F91A0';g.lineWidth=15;g.lineCap='round';g.stroke();
 g.beginPath();g.ellipse(740,740,78,58,-.2,0,Math.PI*2);g.fillStyle='#D6AE5A';g.fill();g.strokeStyle='#8E641B';g.lineWidth=5;g.stroke();
 g.fillStyle='#25313A';g.textAlign='center';g.font='bold 34px Arial,sans-serif';g.fillText('MAGADHA',740,860);g.font='28px Arial,sans-serif';g.fillText('Pataliputra',740,900);
 g.fillStyle='#315F68';g.font='italic 27px Georgia,serif';g.fillText('Ganga',440,700);
 g.fillStyle='#25313A';g.font='bold 33px Arial,sans-serif';g.fillText('MAURYAN SPHERE',540,1130);g.font='25px Arial,sans-serif';g.fillText('Magadha as political foundation',540,1180);
 g.font='26px Arial,sans-serif';g.fillText('Schematic reach · not a precise border map',540,1740);
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;return tx;
}
const scene=new T.Scene();scene.background=new T.Color('#17232D');scene.add(new T.AmbientLight(0xffffff,1.2));
scene.add(K.box(4.42,7.63,.16,0xA77B50,0,0,-.22));
const board=new T.Mesh(new T.PlaneGeometry(4.28,7.48),new T.MeshBasicMaterial({map:mapCanvas()}));board.position.z=-.1;scene.add(board);
const cam=K.camera(38);cam.position.set(0,0,10.9);cam.lookAt(0,0,0);
K.shot({dur:4,setup(){return {scene,camera:cam,update(t,k){cam.position.z=10.9-.25*k;cam.lookAt(0,0,0);board.rotation.z=.006*Math.sin(t*.5);}}},hud:false,vignette:false});


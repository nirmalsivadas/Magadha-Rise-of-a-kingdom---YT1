const K=KAZ,T=K.THREE;
K.config({hud:false,capIn:.08,capOut:.18});
function tex(){
 const c=document.createElement('canvas');c.width=1080;c.height=1920;const g=c.getContext('2d');
 g.fillStyle='#E8D8B5';g.fillRect(0,0,1080,1920);
 const wash=g.createLinearGradient(0,0,0,1920);wash.addColorStop(0,'#F0E5CC');wash.addColorStop(.56,'#E8D8B5');wash.addColorStop(1,'#D6C29B');g.fillStyle=wash;g.fillRect(0,0,1080,1920);
 g.strokeStyle='#7C684B';g.lineWidth=3;g.strokeRect(42,42,996,1836);
 g.textAlign='center';g.fillStyle='#25313A';g.font='600 26px Georgia,serif';g.fillText('HISTORICAL GEOGRAPHY · SCHEMATIC',540,112);
 g.font='bold 54px Georgia,serif';g.fillText('MAHAJANAPADAS',540,215);
 g.font='28px Arial,sans-serif';g.fillStyle='#6A604D';g.fillText('NORTHERN INDIA · APPROXIMATE LOCATIONS',540,266);
 // Geographic relief: northern foothills, open alluvial plain, southern uplands.
 g.beginPath();g.moveTo(90,575);g.lineTo(145,510);g.lineTo(220,550);g.lineTo(300,465);g.lineTo(370,525);g.lineTo(450,450);g.lineTo(520,515);g.lineTo(610,438);g.lineTo(690,510);g.lineTo(770,458);g.lineTo(850,535);g.lineTo(935,475);g.lineTo(995,555);g.lineTo(995,675);g.lineTo(90,675);g.closePath();g.fillStyle='#A99570';g.fill();
 g.beginPath();g.moveTo(90,600);g.lineTo(190,555);g.lineTo(280,600);g.lineTo(380,535);g.lineTo(475,595);g.lineTo(575,525);g.lineTo(680,585);g.lineTo(785,535);g.lineTo(895,600);g.lineTo(995,550);g.lineTo(995,710);g.lineTo(90,710);g.closePath();g.fillStyle='#8F9A78';g.fill();
 g.fillStyle='#25313A';g.font='italic 25px Georgia,serif';g.textAlign='center';g.fillText('HIMALAYAN FOOTHILLS',540,490);
 // Broad floodplain wash.
 g.beginPath();g.moveTo(100,700);g.bezierCurveTo(300,650,720,700,980,680);g.lineTo(980,1120);g.bezierCurveTo(760,1070,350,1100,100,1040);g.closePath();g.fillStyle='rgba(79,145,160,.11)';g.fill();
 // Gentle topographic lines follow the terrain bands; none are decorative rings.
 g.strokeStyle='rgba(94,103,79,.28)';g.lineWidth=2;
 for(let j=0;j<4;j++){g.beginPath();g.moveTo(110,730+j*28);g.bezierCurveTo(360,685+j*30,680,745+j*24,960,705+j*26);g.stroke();}
 // Approximate, softly bounded political regions.
 function region(name,pts,fill,x,y){
  g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]);g.closePath();
  g.fillStyle=fill;g.fill();g.setLineDash([9,10]);g.lineWidth=2;g.strokeStyle='rgba(55,62,54,.5)';g.stroke();g.setLineDash([]);
  g.fillStyle='#25313A';g.font='bold 29px Arial,sans-serif';g.textAlign='center';g.fillText(name,x,y);
 }
 region('KOSALA',[[230,675],[440,655],[495,810],[275,840]],'rgba(117,139,91,.32)',360,750);
 region('VAJJI',[[590,645],[820,650],[860,805],[620,825]],'rgba(79,145,160,.23)',725,735);
 region('VATSA',[[280,890],[500,870],[545,1040],[325,1080]],'rgba(167,123,80,.23)',412,970);
 region('AVANTI',[[135,1110],[340,1080],[390,1270],[180,1310]],'rgba(117,139,91,.27)',260,1180);
 // Magadha core is a focus wash, not a surveyed boundary.
 g.beginPath();g.moveTo(610,875);g.lineTo(810,860);g.lineTo(855,1055);g.lineTo(650,1085);g.closePath();g.fillStyle='rgba(214,174,90,.57)';g.fill();g.strokeStyle='#A87922';g.lineWidth=4;g.setLineDash([8,7]);g.stroke();g.setLineDash([]);
 // Rivers: Ganga prominent, tributaries thinner and visibly joining.
 g.beginPath();g.moveTo(90,855);g.bezierCurveTo(290,820,420,875,595,840);g.bezierCurveTo(770,805,885,835,1000,790);g.strokeStyle='#4F91A0';g.lineWidth=17;g.lineCap='round';g.stroke();
 g.beginPath();g.moveTo(600,555);g.bezierCurveTo(630,640,625,730,660,840);g.strokeStyle='#689BA3';g.lineWidth=8;g.stroke();
 g.beginPath();g.moveTo(790,1275);g.bezierCurveTo(760,1190,750,1120,755,1030);g.strokeStyle='#689BA3';g.lineWidth=9;g.stroke();
 g.fillStyle='#315F68';g.font='italic 27px Georgia,serif';g.textAlign='left';g.fillText('GANGA',145,830);g.fillText('Gandak',610,612);g.fillText('Son',795,1195);
 g.fillStyle='#755416';g.font='bold 34px Georgia,serif';g.textAlign='center';g.fillText('MAGADHA',730,950);
 g.fillStyle='#25313A';g.font='23px Arial,sans-serif';g.fillText('approximate core',730,984);
 // Southern uplands silhouette anchors the lower edge of the geographic frame.
 g.beginPath();g.moveTo(90,1330);g.lineTo(180,1285);g.lineTo(270,1320);g.lineTo(370,1260);g.lineTo(470,1312);g.lineTo(565,1250);g.lineTo(660,1308);g.lineTo(770,1250);g.lineTo(875,1312);g.lineTo(995,1260);g.lineTo(995,1430);g.lineTo(90,1430);g.closePath();g.fillStyle='rgba(128,111,78,.3)';g.fill();
 g.fillStyle='#6A604D';g.font='italic 24px Georgia,serif';g.textAlign='center';g.fillText('SOUTHERN UPLANDS · SCHEMATIC',540,1380);
 // Compass and concise qualification.
 g.fillStyle='#25313A';g.font='bold 26px Arial,sans-serif';g.fillText('N',950,365);g.beginPath();g.moveTo(950,415);g.lineTo(950,385);g.strokeStyle='#25313A';g.lineWidth=3;g.stroke();
 g.font='25px Arial,sans-serif';g.fillText('Selected polities · approximate locations',540,1645);
 g.fillStyle='#6A604D';g.font='22px Arial,sans-serif';g.fillText('Textual list · schematic rivers and terrain · not to scale',540,1690);
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;return tx;
}
const scene=new T.Scene();scene.background=new T.Color('#17232D');scene.add(new T.AmbientLight(0xffffff,1.1));
scene.add(K.box(4.42,7.63,.16,0xA77B50,0,0,-.22));
const board=new T.Mesh(new T.PlaneGeometry(4.28,7.48),new T.MeshBasicMaterial({map:tex()}));board.position.z=-.1;scene.add(board);
const cam=K.camera(38);cam.position.set(0,0,10.9);cam.lookAt(0,0,0);
K.shot({dur:4,setup(){return{scene,camera:cam,update(t,k){cam.position.z=10.9-.22*k;cam.lookAt(0,0,0);board.rotation.z=.004*Math.sin(t*.5);}}},hud:false,vignette:false});


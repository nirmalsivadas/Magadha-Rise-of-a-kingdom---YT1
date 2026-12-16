const K=KAZ,T=K.THREE;
K.config({hud:false});
function texture(){
 const c=document.createElement('canvas');c.width=1080;c.height=1920;const g=c.getContext('2d');
 g.fillStyle='#E8D8B5';g.fillRect(0,0,1080,1920);
 const wash=g.createLinearGradient(0,0,0,1920);wash.addColorStop(0,'#F0E5CC');wash.addColorStop(1,'#D6C29B');g.fillStyle=wash;g.fillRect(0,0,1080,1920);
 g.strokeStyle='#7C684B';g.lineWidth=3;g.strokeRect(42,42,996,1836);
 g.textAlign='center';g.fillStyle='#25313A';g.font='600 26px Georgia,serif';g.fillText('HISTORICAL GEOGRAPHY · SCHEMATIC',540,112);
 g.font='bold 58px Georgia,serif';g.fillText('MAGADHA TO EMPIRE',540,220);
 g.font='26px Arial,sans-serif';g.fillStyle='#6A604D';g.fillText('A REGIONAL, APPROXIMATE VIEW',540,270);
 // More recognizable schematic South Asian coastline, without modern political borders.
 g.beginPath();g.moveTo(170,650);g.lineTo(220,575);g.lineTo(315,520);g.lineTo(440,445);g.quadraticCurveTo(575,415,700,448);
 g.lineTo(785,485);g.lineTo(825,535);g.lineTo(915,555);g.lineTo(960,610);g.lineTo(930,670);
 g.quadraticCurveTo(900,745,865,820);g.lineTo(830,940);g.lineTo(790,1060);g.lineTo(755,1190);
 g.quadraticCurveTo(715,1360,625,1560);g.quadraticCurveTo(590,1645,555,1580);g.lineTo(510,1470);
 g.lineTo(465,1340);g.lineTo(410,1220);g.quadraticCurveTo(365,1110,325,1000);g.lineTo(275,900);
 g.lineTo(220,810);g.lineTo(175,730);g.quadraticCurveTo(155,685,170,650);g.closePath();
 g.fillStyle='#C6B58D';g.fill();g.strokeStyle='#75654B';g.lineWidth=5;g.stroke();
 // Low-contrast terrain relief, with northern mountain arc and southern plateau marks.
 g.strokeStyle='rgba(90,92,70,.25)';g.lineWidth=3;
 for(let i=0;i<4;i++){g.beginPath();g.moveTo(330,535+i*22);g.quadraticCurveTo(560,460+i*20,820,540+i*26);g.stroke();}
 // Ganga corridor across the north.
 g.beginPath();g.moveTo(250,700);g.bezierCurveTo(400,655,560,720,735,665);g.bezierCurveTo(810,650,865,675,910,650);g.strokeStyle='#4F91A0';g.lineWidth=13;g.lineCap='round';g.stroke();
 g.fillStyle='#315F68';g.font='italic 25px Georgia,serif';g.textAlign='left';g.fillText('Ganga',365,680);
 // Diffuse, partial northern/central sphere; intentionally no closed sovereign frontier.
 g.beginPath();g.moveTo(300,665);g.bezierCurveTo(430,560,690,565,825,675);g.bezierCurveTo(865,770,810,890,770,970);g.bezierCurveTo(670,1050,485,1000,365,905);g.quadraticCurveTo(295,815,300,665);g.closePath();
 g.fillStyle='rgba(214,174,90,.20)';g.fill();g.setLineDash([12,12]);g.strokeStyle='rgba(168,121,34,.72)';g.lineWidth=4;g.stroke();g.setLineDash([]);
 // Magadha is a smaller solid core within the broader approximate zone.
 g.beginPath();g.ellipse(748,735,53,38,-.18,0,Math.PI*2);g.fillStyle='#D6AE5A';g.fill();g.strokeStyle='#8E641B';g.lineWidth=4;g.stroke();
 g.fillStyle='#25313A';g.textAlign='left';g.font='bold 29px Arial,sans-serif';g.fillText('MAGADHA CORE',640,825);
 g.font='25px Arial,sans-serif';g.fillText('Pataliputra',665,860);
 g.fillStyle='#25313A';g.font='bold 29px Arial,sans-serif';g.textAlign='center';g.fillText('WIDER MAURYAN SPHERE',540,1050);
 g.font='24px Arial,sans-serif';g.fillText('approximate regional reach',540,1090);
 // Legend makes the two geographic concepts distinct.
 g.fillStyle='#D6AE5A';g.fillRect(205,1325,34,34);g.strokeStyle='#8E641B';g.lineWidth=3;g.strokeRect(205,1325,34,34);
 g.fillStyle='#25313A';g.textAlign='left';g.font='25px Arial,sans-serif';g.fillText('Magadha core',260,1352);
 g.fillStyle='rgba(214,174,90,.28)';g.fillRect(205,1390,34,34);g.setLineDash([5,5]);g.strokeStyle='#A87922';g.strokeRect(205,1390,34,34);g.setLineDash([]);
 g.fillStyle='#25313A';g.fillText('Wider sphere · approximate, no exact border',260,1417);
 g.textAlign='center';g.font='24px Arial,sans-serif';g.fillStyle='#6A604D';g.fillText('Schematic reach only · does not map precise territorial limits',540,1735);
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;return tx;
}
const scene=new T.Scene();scene.background=new T.Color('#17232D');scene.add(new T.AmbientLight(0xffffff,1.1));
scene.add(K.box(4.42,7.63,.16,0xA77B50,0,0,-.22));
const board=new T.Mesh(new T.PlaneGeometry(4.28,7.48),new T.MeshBasicMaterial({map:texture()}));board.position.z=-.1;scene.add(board);
const cam=K.camera(38);cam.position.set(0,0,10.9);cam.lookAt(0,0,0);
K.shot({dur:4,setup(){return{scene,camera:cam,update(t,k){cam.position.z=10.9-.2*k;cam.lookAt(0,0,0);board.rotation.z=.004*Math.sin(t*.45);}}},hud:false,vignette:false});


import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export function createTraveler() {
  const traveler = new THREE.Group();
  const sphere = new THREE.SphereGeometry(1,24,16);
  const fabric = (color:string) => new THREE.MeshStandardMaterial({color,roughness:.84});
  const skin = fabric('#b96c43');
  const hair = fabric('#291b1a');
  const beard = fabric('#402723');
  const canvas = fabric('#d9a15a');
  const leather = fabric('#6b3821');
  const pine = fabric('#155052');
  const navy = fabric('#253447');
  const ink = fabric('#121923');
  const cream = fabric('#ffedc6');
  const scarf = fabric('#e84515');
  const brass = fabric('#efae42');
  const group = (parent:THREE.Group,left:number,up:number,front:number) => {
    const part = new THREE.Group();
    parent.add(part);
    part.position.set(left,up,front);
    return part;
  };
  function oval(parent:THREE.Group,material:THREE.Material,left:number,up:number,front:number,width:number,height:number,depth:number) {
    const part=new THREE.Mesh(sphere,material);
    part.scale.set(width,height,depth);
    part.position.set(left,up,front);
    parent.add(part);
    return part;
  }
  function block(parent:THREE.Group,material:THREE.Material,left:number,up:number,front:number,width:number,height:number,depth:number,radius=.04) {
    const part=new THREE.Mesh(new RoundedBoxGeometry(width,height,depth,2,radius),material);
    part.position.set(left,up,front);
    parent.add(part);
    return part;
  }
  const torso = group(traveler,0,.91,0);
  block(torso,pine,0,.31,0,.64,.76,.43,.16);
  block(torso,leather,0,.035,0,.63,.084,.44);
  block(torso,brass,0,.04,.228,.115,.075,.024,.008);
  block(torso,canvas,0,.44,-.3,.7,.85,.42,.12);
  block(torso,leather,0,.59,-.51,.63,.27,.09);
  const roll = new THREE.Mesh(new THREE.CylinderGeometry(.136,.136,.99,20),pine);
  roll.rotation.z=Math.PI/2;
  roll.position.set(0,.856,-.39);
  torso.add(roll);
  const head=group(torso,0,1.04,0);
  oval(head,hair,0,.04,-.065,.352,.379,.326);
  oval(head,beard,0,-.072,.034,.328,.346,.312);
  oval(head,skin,0,.025,.058,.324,.355,.31);
  oval(head,skin,0,-.073,.353,.066,.069,.073);
  oval(head,beard,0,-.229,.256,.176,.079,.065);
  const smile = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-.079,-.193,.317),new THREE.Vector3(0,-.247,.337),new THREE.Vector3(.079,-.193,.317)
  ),12,.013,6),cream);
  head.add(smile);
  const eyes:THREE.Mesh[]=[];
  const limbs=[-1,1].map(side=>{
    oval(head,skin,side*.326,-.018,0,.06,.092,.055);
    oval(head,hair,side*.294,.09,.09,.047,.15,.068);
    oval(head,beard,side*.065,-.165,.324,.078,.026,.031).rotation.z=-side*.22;
    oval(head,hair,side*.134,.096,.338,.084,.021,.021).rotation.z=-side*.065;
    eyes.push(oval(head,ink,side*.13,.016,.345,.039,.056,.024));
    eyes.push(oval(head,cream,side*.13-.009,.033,.369,.012,.014,.009));
    block(torso,leather,side*.218,.448,.197,.087,.49,.072).rotation.z=-side*.13;
    block(torso,brass,side*.217,.412,.238,.085,.055,.018,.006);
    oval(torso,leather,side*.281,.856,-.39,.045,.15,.151);
    const arm=group(torso,side*.36,.56,0);
    oval(arm,pine,0,-.137,0,.121,.24,.138);
    const elbow=group(arm,0,-.31,0);
    oval(elbow,pine,0,-.106,0,.103,.19,.112);
    oval(elbow,canvas,0,-.222,0,.104,.057,.108);
    oval(elbow,skin,0,-.316,0,.09,.117,.088);
    oval(elbow,skin,-side*.062,-.29,.048,.04,.064,.04);
    const leg=group(torso,side*.164,-.008,0);
    oval(leg,navy,0,-.176,0,.151,.285,.177);
    const knee=group(leg,0,-.414,0);
    oval(knee,navy,0,-.124,0,.125,.223,.129);
    block(knee,leather,0,-.355,.05,.26,.234,.411,.083);
    block(knee,ink,0,-.456,.05,.27,.076,.425,.032);
    block(knee,canvas,0,-.291,.197,.185,.036,.042,.012);
    return {side,leg,knee,arm,elbow};
  });
  oval(torso,scarf,0,.682,.038,.372,.111,.302);
  block(torso,scarf,.119,.558,.252,.142,.305,.062).rotation.z=.24;
  const hat=group(head,0,.228,0);
  hat.rotation.z=-.065;
  hat.rotation.x=-.08;
  oval(hat,canvas,0,0,0,.564,.046,.512);
  const crown=new THREE.Mesh(new THREE.CylinderGeometry(.246,.365,.256,36),canvas);
  crown.position.y=.139;
  hat.add(crown);
  oval(hat,canvas,0,.25,0,.261,.071,.261);
  const band=new THREE.Mesh(new THREE.CylinderGeometry(.331,.366,.078,36),leather);
  band.position.y=.072;
  hat.add(band);
  block(hat,brass,-.14,.072,.324,.094,.064,.021,.009).rotation.y=-.4;

  function pose(time:number,steps:number,walking:number,facing:number,wave:number) {
    traveler.rotation.y=facing;
    torso.position.y=.91+Math.abs(Math.sin(steps))*.067*walking;
    torso.rotation.z=.035*Math.sin(steps)*walking;
    head.rotation.y=-facing*.33+Math.sin(time*.88)*.085;
    head.rotation.z=Math.sin(time*1.3)*.036;
    for(const eye of eyes) eye.visible=time%4.7<4.56;
    for(const {side,leg,knee,arm,elbow} of limbs) {
      const stride=side*walking*Math.sin(steps);
      leg.rotation.x=stride*.52;
      knee.rotation.x=Math.max(0,side*Math.cos(steps))*.68*walking;
      arm.rotation.x=-stride*.52-.08;
      arm.rotation.z=side*.14;
      elbow.rotation.x=-.28;
      if(side===1) {
        arm.rotation.z+=wave*2.07;
        elbow.rotation.z=wave*(.61+.42*Math.sin(time*6));
      }
    }
  }
  return {traveler,pose};
}

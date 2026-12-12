import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { createTraveler } from './traveler';
import { smooth } from './landscape';

export function createGondola(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-8, 8, 5, -5, .1, 80);
  camera.position.z = 30;
  const rig = new THREE.Group();
  const car = new THREE.Group();
  scene.add(rig);
  rig.add(car);
  car.position.y = -2.85;
  car.rotation.order = 'YXZ';
  const paint = (color: string, roughness = .48, metalness = 0) => new THREE.MeshStandardMaterial({color, roughness, metalness});
  const red = paint('#f44310', .3);
  const edge = paint('#a4240a');
  const black = paint('#142331');
  const steel = paint('#405566', .3, .25);
  const white = paint('#fff3d4');
  const rubber = paint('#0b131d');
  const gold = paint('#ffab18');
  const glass = paint('#16415b');
  const glint = new THREE.MeshBasicMaterial({color:'#b8e6ff',transparent:true,opacity:.21,depthWrite:false});
  const materials = new Set<THREE.Material>();
  const geometries = new Set<THREE.BufferGeometry>();
  function mesh(parent: THREE.Group, geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number) {
    geometries.add(geometry);
    materials.add(material);
    const object = new THREE.Mesh(geometry, material);
    parent.add(object);
    object.position.set(x,y,z);
    return object;
  }
  function box(material: THREE.Material, x: number, y: number, z: number, width: number, height: number, depth: number, radius = 0, parent = car) {
    return mesh(parent, radius ? new RoundedBoxGeometry(width,height,depth,3,radius) : new THREE.BoxGeometry(width,height,depth), material,x,y,z);
  }
  function wheel(parent: THREE.Group, material: THREE.Material, x: number, y: number, z: number, radius: number, thickness: number) {
    const part = mesh(parent,new THREE.CylinderGeometry(radius,radius,thickness,32),material,x,y,z);
    part.rotation.x = Math.PI/2;
    return part;
  }

  box(black,0,-1.39,0,3.12,.28,1.96,.13);
  box(edge,0,-1.325,0,3.4,.12,2.12,.06);
  box(black,0,-.09,-1,3.43,2.44,.15,.07);
  box(glass,0,.34,-.91,3.4,1.52,.06);
  box(red,-.88,-.88,1,1.78,.94,.25,.08);
  box(white,-.88,-.61,1.13,1.78,.085,.04);
  box(glass,-.81,.34,1,1.62,1.52,.18,.06);
  for(const offset of [-1.05,-.73]) {
    mesh(car,new THREE.PlaneGeometry(offset===-.73 ? .07 : .21,1.31),glint,offset,.326,1.11).rotation.z=-.35;
  }
  const door = new THREE.Group();
  car.add(door);
  box(red,.826,-.88,1.24,1.71,.94,.14,.06,door);
  box(white,.826,-.61,1.314,1.71,.085,.027,0,door);
  box(black,.826,-.415,1.24,1.71,.098,.14,.03,door);
  box(black,1.63,.32,1.24,.11,1.55,.14,.03,door);
  box(steel,1.45,-.81,1.34,.068,.26,.06,.026,door);
  const windowPane = new THREE.MeshBasicMaterial({color:'#9edbff',transparent:true,opacity:.095,depthWrite:false});
  mesh(door,new THREE.PlaneGeometry(1.55,1.42),windowPane,.805,.32,1.24);
  mesh(door,new THREE.PlaneGeometry(.08,1.31),glint,1.2,.326,1.26).rotation.z=-.32;
  const badge = document.createElement('canvas');
  badge.width=256;badge.height=96;
  const ink=badge.getContext('2d')!;
  ink.fillStyle='#fff7da';ink.font='bold 82px sans-serif';ink.textAlign='center';
  ink.fillText('01',128,78);
  const texture=new THREE.CanvasTexture(badge);
  texture.colorSpace=THREE.SRGBColorSpace;
  mesh(door,new THREE.PlaneGeometry(1.06,.398),new THREE.MeshBasicMaterial({map:texture,transparent:true}),.82,-.97,1.32);
  for(const side of [-1,1]) box(white,-.92+side*.102,-.97,1.143,.105,.38,.03).rotation.z=side*.64;
  box(black,0,1.12,0,3.62,.2,2.34,.09);
  box(red,0,1.27,0,3.78,.27,2.46,.13);
  box(edge,0,1.152,0,3.74,.042,2.43,.02);
  box(white,0,1.39,0,3.43,.11,2.13,.05);
  for(let index=-3;index<=3;index++) box(white,index*.42,1.45,0,.095,.06,1.87,.03);
  for(const side of [-1,1]) {
    box(red,side*1.676,-.88,0,.19,.94,2.17,.07);
    box(white,side*1.77,-.61,0,.035,.085,2.17);
    box(glass,side*1.646,.34,0,.146,1.52,2.14,.06);
    box(red,side*1.62,.33,1.02,.18,1.77,.21,.08);
    box(black,side*1.72,.35,0,.1,1.56,.11,.03);
    box(steel,side*1.72,.38,-.48,.05,1.17,.64,.02);
    box(black,side*1.75,-.94,0,.07,.09,1.82,.03);
    for(let index=0;index<4;index++) box(edge,side*1.769,-1.06+index*.085,.48,.02,.045,.55,.01);
  }
  box(black,0,.32,1.1,.12,1.57,.09,.04);
  box(black,-.81,-.415,1.11,1.62,.098,.07,.03);
  box(steel,0,.995,1.1,3.18,.05,.05);
  box(black,0,1.53,0,1,.24,.79,.09);
  box(steel,0,1.72,0,.34,.46,.37,.04);
  box(black,0,2.28,0,.195,1.17,.24,.04);
  box(steel,.01,2.25,.12,.095,1.04,.02);
  wheel(car,black,0,2.85,0,.21,.3);
  wheel(car,steel,0,2.85,.17,.115,.04);

  const stage=new THREE.Group();
  const dock=new THREE.Group();
  const peak=new THREE.Group();
  const {traveler,pose}=createTraveler();
  scene.add(stage);
  stage.add(dock,peak,traveler);
  const timber=paint('#91522d');
  const plank=paint('#cd8551');
  const snow=paint('#e0f3ff');
  const cliff=paint('#3e516d');
  const shadow=mesh(stage,new THREE.CircleGeometry(1,30),new THREE.MeshBasicMaterial({color:'#0e1622',transparent:true,opacity:.43}),0,0,2.12);
  shadow.scale.set(.56,.066,1);
  box(black,5.65,-1.79,1.58,12.2,.33,2.24,.04,dock);
  for(let index=0;index<24;index++) box(index%2 ? plank : timber,index*.51-.19,-1.58,1.58,.503,.22,2.32,.02,dock);
  box(gold,5.66,-1.565,2.75,12.2,.075,.03,0,dock);
  for(let index=0;index<7;index++) {
    const left=index*1.75;
    box(black,left,-3.55,2.16,.22,3.6,.27,0,dock);
    box(steel,left+.87,-2.72,2.12,.124,2.36,.14,0,dock).rotation.z=.81;
    if(index>0) box(black,left+.42,-.84,.47,.115,1.3,.115,.025,dock);
  }
  for(const height of [-.21,-.89]) box(steel,6.92,height,.47,9.56,.082,.082,.02,dock);

  function face(material:THREE.Material,points:number[]) {
    const geometry=new THREE.BufferGeometry();
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
    geometry.computeVertexNormals();
    material.side=THREE.DoubleSide;
    return mesh(peak,geometry,material,0,0,0);
  }
  const ridge=[[-10,-10],[-1.4,-4.9],[.3,-3.04],[1.43,-1.48],[2,-1.17],[2.86,-.92],[3.51,-.5],[4.1,-.18],[4.9,-.18],[5.62,-.25],[6.08,-.7],[7.1,-1.12],[8.4,-2.2],[12,-4.2],[19,-9]];
  const ice=paint('#8eb0d4');
  const stone=paint('#273856');
  const shale=paint('#506784');
  const facets=[cliff,stone,shale,cliff,stone];
  let row=ridge.map(([left,top])=>[left,top,2.04]);
  for(let level=0;level<5;level++) {
    const next=ridge.map(([left,top],index)=>[
      left+(left-4.5)*(level+1)*.17+Math.sin(index*4.21+level)*.24,
      top-.37-level**1.6*1.34+Math.cos(index*3.48+level)*(.22+level*.09),
      1.92+Math.sin(index*2.7+level)*.31,
    ]);
    for(let index=1;index<ridge.length;index++) {
      const upper=level===0 ? (index%4===0 ? ice : snow) : facets[(index+level*2)%5];
      const lower=level===0 && index%3!==1 ? ice : facets[(index*3+level)%5];
      face(upper,[...row[index-1],...next[index-1],...row[index]]);
      face(lower,[...row[index],...next[index-1],...next[index]]);
    }
    row=next;
  }
  box(steel,5.58,1.25,1.48,.069,3.18,.069,.02,peak);
  box(gold,5.58,2.85,1.48,.118,.118,.118,.05,peak);
  const flag=face(new THREE.MeshBasicMaterial({color:'#ff5626'}),[0,0,0,0,-.66,0,1.12,-.33,0]);
  flag.position.set(5.58,2.74,1.48);

  const carriage = new THREE.Group();
  rig.add(carriage);
  box(steel,0,0,0,1.72,.17,.16,.055,carriage);
  for(const offset of [-.72,-.42,.42,.72]) {
    wheel(carriage,rubber,offset,.17,0,.16,.19);
    wheel(carriage,steel,offset,.17,.102,.104,.03);
    wheel(carriage,white,offset,.17,.125,.045,.01);
  }
  const lines = [0,.32].map(height => box(black,0,height,-.15,60,.041,.041,0,carriage));
  const light = new THREE.DirectionalLight('#fff0cc',2.45);
  light.position.set(-5,8,4);
  const ambient = new THREE.HemisphereLight('#e5f4ff','#f1c2a8',1.65);
  scene.add(ambient,light);
  let aspect = 1;
  let slope = 1;
  function resize(width: number,height: number) {
    renderer.setSize(width,height,false);
    aspect = width/height;
    const mobile = width < 760 && aspect < 1.1;
    const scale = mobile ? Math.min(aspect*1.19,.67) : Math.min(aspect*.59,1.02);
    camera.left = -aspect*5;
    camera.right = aspect*5;
    camera.updateProjectionMatrix();
    rig.scale.setScalar(scale);
    stage.scale.setScalar(scale);
    slope = Math.atan((mobile ? .255 : 1.22)/aspect);
    for(const line of lines) line.scale.x = Math.max(1,aspect/scale);
  }
  function draw(time:number, pointer:number, left:number, top:number, progress:number) {
    const night=smooth(.65,.96,progress);
    const departure=smooth(.124,.207,progress);
    const arrival=smooth(.745,.836,progress);
    const away=smooth(.915,.998,progress);
    const airborne=departure-arrival;
    const board=smooth(.009,.078,progress);
    const enter=smooth(.075,.104,progress);
    const exit=smooth(.861,.901,progress);
    const climb=smooth(.896,.983,progress);
    const inside=enter-exit;
    const open=smooth(0,.028,progress)-smooth(.104,.125,progress)+smooth(.836,.861,progress)-smooth(.902,.921,progress);
    const walk = 1-smooth(.73,1,Math.abs(2*board-1))*smooth(.65,1,Math.abs(2*climb-1))*smooth(.65,1,Math.abs(2*inside-1));
    const scale=stage.scale.x;
    stage.position.set((left-.5)*10*aspect,(.5-top)*10,0);
    rig.position.copy(stage.position);
    rig.position.x-=away*aspect*6;
    rig.position.y+=2.85*scale-away*10;
    rig.visible=away<1;
    rig.rotation.z = Math.sin(time*1.6)*.021*airborne;
    carriage.rotation.z = slope-rig.rotation.z;
    car.rotation.set(.12,-.34+airborne*(pointer*.12+Math.sin(time*.7)*.042),0);
    door.position.x=-open*1.66;
    dock.visible=airborne<1 && away<1;
    const dockOffset=progress<.45 ? -departure : 1-arrival;
    dock.position.set(dockOffset*14-away*12,dockOffset*7-away*8,0);
    peak.visible=arrival>0;
    peak.position.set((1-arrival)*14,(1-arrival)*7,0);
    flag.rotation.y=.31*Math.sin(time*3);
    flag.rotation.z=.065*Math.sin(time*3.7);
    const outsideX=.33+(1-board)*3.15+climb*4.08;
    const segment=ridge.findIndex(([left])=>left>=outsideX);
    const [startX,startY]=ridge[segment-1];
    const [endX,endY]=ridge[segment];
    const floor=climb===0 ? -1.47 : Math.max(-1.47,startY+(endY-startY)*(outsideX-startX)/(endX-startX));
    traveler.position.set(outsideX+inside*.25,floor+inside*.197,2.45-inside*2.08);
    traveler.scale.setScalar(1.19-.31*inside);
    const facing=progress<.45 ? -.36-.78*walk+.31*inside : (1-smooth(.953,.99,progress))*(.2+.97*walk);
    pose(time,(board*5+enter*2+exit*2+climb*7)*Math.PI,walk,facing,smooth(.971,.997,progress));
    shadow.visible=inside<.65;
    shadow.position.set(traveler.position.x,floor+.012,2.81);
    light.intensity = 2.45-night*.85;
    renderer.render(scene,camera);
  }
  return {resize,draw,dispose(){
    traveler.traverse(part=>{
      if(part instanceof THREE.Mesh){
        geometries.add(part.geometry);
        materials.add(part.material);
      }
    });
    for(const geometry of geometries) geometry.dispose();
    for(const material of materials) material.dispose();
    texture.dispose();
    renderer.dispose();
  }};
}

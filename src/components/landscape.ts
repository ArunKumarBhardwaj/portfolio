const skies = [
  ['#91d2ea','#e5f5ed','#ffedcc','#fff5c8','#93b8c9','#6a95aa','#457889','#295966','#123c46','#092937'],
  ['#71bce0','#d6f2f7','#fdf1d2','#fff7d9','#86adc5','#6287ac','#416b91','#345373','#1d3a55','#11263e'],
  ['#ef9874','#ffcb89','#ffebba','#fff4bf','#d18777','#b56865','#945460','#623d52','#402d47','#231e35'],
  ['#091734','#25386b','#b37189','#fff4da','#696594','#494f80','#333d6e','#232f5c','#182248','#0d1630'],
];

export function smooth(start:number,end:number,value:number) {
  const fraction = Math.max(0,Math.min(1,(value-start)/(end-start)));
  return fraction*fraction*(3-2*fraction);
}

function blend(from:string,to:string,mix:number) {
  const channels = [1,3,5].map(index=>{
    const first = parseInt(from.slice(index,index+2),16);
    return Math.round(first+(parseInt(to.slice(index,index+2),16)-first)*mix);
  });
  return `rgb(${channels.join(',')})`;
}

export function landscape(canvas:HTMLCanvasElement) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const ratio = Math.min(devicePixelRatio,1.5);
  canvas.width = width*ratio;
  canvas.height = height*ratio;
  const context = canvas.getContext('2d',{alpha:false})!;
  context.scale(ratio,ratio);
  const portrait = width<760 && width/height<1.1;
  let seed = 8621;
  function random() {
    seed = seed*16807%2147483647;
    return seed/2147483647;
  }
  const stars = Array.from({length:260},()=>[random(),random()*.7,random()*1.55+.35]);
  const clouds = Array.from({length:12},(_,index)=>{
    const path = new Path2D();
    const size = width*(.08+random()*.17);
    for(let part=0;part<19;part++) {
      const center = (part/18-.5)*size;
      const radius = size*(.01+Math.sin(part/18*Math.PI)*random()*.13);
      path.moveTo(center,0);
      path.ellipse(center,0,size*.11,radius,0,Math.PI,2*Math.PI);
    }
    path.rect(-size*.57,size*.022,size*.36,size*.006);
    return {path,left:index*.172,top:.14+random()*.41};
  });
  function pine(path:Path2D,left:number,base:number,size:number) {
    path.rect(left-size*.018,base-size*.3,size*.036,size*.34);
    for(let level=0;level<5;level++) {
      const spread = size*(.065+level*.032);
      const tip = base-size*(1-level*.118);
      path.moveTo(left,tip);
      path.lineTo(left+spread,tip+size*.365);
      path.lineTo(left,tip+size*.32);
      path.lineTo(left-spread,tip+size*.365);
      path.closePath();
    }
  }
  function ridge(layer:number,travel:number,drop:number,anchors:number[],trees=0) {
    const outline = new Path2D();
    const snow = new Path2D();
    const shade = new Path2D();
    const lights:number[][]=[];
    const points:number[]=[];
    const length = Math.ceil(width*(1+travel));
    let index=2;
    outline.moveTo(0,height);
    for(let left=0;left<=length;left++) {
      const position = left/width;
      while(position>anchors[index] && index<anchors.length-2) index+=2;
      const mix = (position-anchors[index-2])/(anchors[index]-anchors[index-2]);
      const base = anchors[index-1]*(1-mix)+anchors[index+1]*mix;
      const noise = Math.sin(position*103+layer)*.46+Math.sin(position*203)*.23+Math.sin(position*456)*.11+random()*.16;
      const top = height*(base+noise*(trees ? .011 : .026));
      outline.lineTo(left,top);
      points.push(top);
    }
    outline.lineTo(length,height);
    outline.closePath();
    if(layer===5) {
      for(let peak=2;peak<anchors.length-2;peak+=2) {
        if(anchors[peak+1]>.45) continue;
        const summit = Math.round(anchors[peak]*width);
        const top = points[summit];
        const span = Math.min(.105*width,(anchors[peak]-anchors[peak-2])*width*.76,(anchors[peak+2]-anchors[peak])*width*.78);
        for(const side of [-1,1]) {
          const cap = side===-1 ? snow : shade;
          cap.moveTo(summit,top);
          for(let distance=1;distance<span;distance++) {
            const left=summit+side*distance;
            cap.lineTo(left,points[left]);
          }
          for(let step=10;step>0;step--) {
            const left=summit+side*span*step/10;
            cap.lineTo(left,points[Math.round(left)]+height*(step%2 ? .06 : .012));
          }
          cap.lineTo(summit-span*.12,top+height*.066);
          cap.closePath();
        }
      }
    }
    if(trees) {
      for(let left=0;left<length;left+=2+Math.floor(random()*trees*height*.15)) {
        pine(outline,left,points[left]+3,trees*height*(.24+.82*random()));
      }
      if(layer===9) {
        for(let clump=0;clump<10;clump++) {
          const center = width*(clump*.44+.016);
          for(let tree=0;tree<9;tree++) {
            const left = Math.round(center+random()*width*.076);
            if(left<length) pine(outline,left,points[left]+18,height*(.1+random()*.22));
          }
        }
      }
      if(layer===7) {
        for(let village=0;village<10;village++) {
          const start = random()*(length-width*.07);
          for(let light=0;light<18;light++) {
            const left=Math.round(start+random()*width*.07);
            lights.push([left,points[left]+random()*height*.038]);
          }
        }
      }
    }
    return {layer,travel,drop,outline,snow,shade,lights};
  }
  const layers = [
    ridge(4,.29,.05,[0,.62,.18,.67,.32,.56,.46,.63,.6,.435,.74,.54,.95,.34,1.12,.54,1.31,.37]),
    ridge(5,.48,.085,[0,.69,.22,.72,.4,.59,.55,.42,.7,.59,.88,.36,1.02,.52,1.21,.295,1.37,.49,1.5,.375]),
    ridge(6,.82,.08,[0,.645,.1,.607,.26,.74,.42,.665,.51,.58,.69,.67,.96,.47,1.15,.615,1.37,.52,1.56,.42,1.84,.61]),
    ridge(7,1.22,.11,[0,.695,.28,.79,.5,.693,.64,.71,.83,.62,1.02,.595,1.38,.73,1.56,.59,1.76,.645,2,.55,2.25,.68],.025),
    ridge(8,1.95,.12,[0,.739,.32,.865,.59,.79,.78,.82,1,.7,1.4,.81,1.62,.73,1.95,.755,2.26,.67,2.6,.73,2.97,.58],.063),
    ridge(9,3.12,.14,[0,.79,.22,.88,.51,.92,.83,.84,1,.78,1.25,.88,1.63,.82,2,.91,2.45,.74,2.75,.88,3.15,.71,3.44,.82,3.7,.73,4.14,.665],.09),
  ];
  return (progress:number)=>{
    const phase = Math.min(2,Math.floor(progress*3));
    const dusk=['#57446e','#c67e93','#ffad76','#fff4da','#895d82','#714975','#573d6b','#413362','#29254d','#181834'];
    const colors = skies[phase].map((color,index)=>{
      if(phase<2) return blend(color,skies[phase+1][index],smooth(phase,phase+1,progress*3));
      return progress<.805 ? blend(color,dusk[index],smooth(2/3,.805,progress)) : blend(dusk[index],skies[3][index],smooth(.805,.972,progress));
    });
    const night = smooth(.68,.97,progress);
    const sky = context.createLinearGradient(0,0,0,height*.78);
    sky.addColorStop(0,colors[0]);sky.addColorStop(.68,colors[1]);sky.addColorStop(1,colors[2]);
    context.fillStyle = sky;
    context.fillRect(0,0,width,height);
    context.fillStyle = '#fffbea';
    for(const [left,top,size] of stars) {
      context.globalAlpha=night*size*.48;
      context.fillRect(left*width,top*height,size,size);
    }
    function disk(left:number,top:number,radius:number,opacity:number) {
      const centerX = width*left;
      const centerY = height*top;
      const glow = context.createRadialGradient(centerX,centerY,0,centerX,centerY,radius*2.6);
      glow.addColorStop(0,colors[3]);glow.addColorStop(1,colors[3].replace(')',',0)'));
      context.globalAlpha = opacity*.65;
      context.fillStyle = glow;
      context.fillRect(0,0,width,height);
      context.beginPath();context.arc(centerX,centerY,radius,0,Math.PI*2);
      context.globalAlpha = opacity;
      context.fillStyle = colors[3];context.fill();
    }
    disk(.84-progress*.19,.285+progress**3*.56,Math.min(width*.108,height*.144),1-night);
    disk(portrait ? .84 : .53,.51-night*.31,Math.min(width*.055,height*.064),night);
    context.fillStyle='#fffcef';
    context.globalAlpha=.64-night*.53;
    for(const cloud of clouds) {
      context.save();
      context.translate(width*(cloud.left-progress*.78),height*(cloud.top+progress*.13));
      context.fill(cloud.path);context.restore();
    }
    context.globalAlpha=1;
    if(!portrait) for(let index=0;index<5;index++) {
      const left = width*(.49+index*.028+progress*.55);
      const top = height*(.27+Math.sin(index*1.8)*.024-progress*.19);
      const wing = 3+Math.sin(index+progress*125)*3;
      context.beginPath();context.moveTo(left-10,top-wing);
      context.quadraticCurveTo(left-5,top-wing,left,top);
      context.quadraticCurveTo(left+4,top-wing-2,left+10,top-wing-3);
      context.strokeStyle=colors[8];context.lineWidth=1.5;context.stroke();
    }
    for(const layer of layers) {
      context.save();
      context.translate(-progress*width*layer.travel,height*(progress*layer.drop+smooth(.89,1,progress)*.12));
      context.fillStyle=colors[layer.layer];context.fill(layer.outline);
      if(layer.layer===5) {
        context.fillStyle=blend('#fff8e8','#b9bdda',night);context.fill(layer.snow);
        context.fillStyle=blend('#c7e0e9','#777fa5',night);context.fill(layer.shade);
      }
      context.fillStyle='#ffd887';context.globalAlpha=night;
      for(const [left,top] of layer.lights) context.fillRect(left,top,2,1.5);
      context.restore();
    }
  };
}

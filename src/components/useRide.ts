import { useEffect, useRef, useState } from 'react';
import { landscape, smooth } from './landscape';
import { natureSound } from './natureSound';

const duration = 40;
const fallbackFrames = [0,.035,.064,.087,.11,.146,.19,.5,.777,.84,.878,.905,.927,.95,.97,1];
const clamp = (value:number)=>Math.max(0,Math.min(1,value));

export function useRide() {
  const sky = useRef<HTMLCanvasElement>(null);
  const cabin = useRef<HTMLCanvasElement>(null);
  const timeline = useRef({position:0,target:0,playing:false});
  const audio = useRef<ReturnType<typeof natureSound> | null>(null);
  const [sound,setSound] = useState<boolean | null>(null);
  const [playing,setPlaying] = useState(false);
  const [progress,setProgress] = useState(0);
  const [fallback,setFallback] = useState(false);
  const [portrait,setPortrait] = useState(false);
  const [reduced,setReduced] = useState(false);
  const drag = useRef<{left:number;top:number;position:number} | null>(null);
  const moved = useRef(false);

  function enableSound(enabled:boolean) {
    if(enabled && !audio.current && window.AudioContext) {
      audio.current=natureSound();
      audio.current.altitude(timeline.current.position,timeline.current.playing);
    }
    audio.current?.mute(!enabled);
    setSound(enabled && !!audio.current);
  }
  function play(enabled:boolean) {
    timeline.current.playing=enabled;
    audio.current?.altitude(timeline.current.position,enabled);
    setPlaying(enabled);
  }
  function toggle() {
    const ride = timeline.current;
    if(!ride.playing && sound===null) enableSound(true);
    if(ride.position===1) ride.target=0;
    play(!ride.playing);
  }
  function seek(value:number) {
    play(false);
    timeline.current.target=clamp(value);
  }
  useEffect(()=>{
    const canvas = cabin.current!;
    const backdrop = sky.current!;
    const ride = timeline.current;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let model:ReturnType<typeof import('./gondola').createGondola> | undefined;
    let paint:ReturnType<typeof landscape>;
    let disposed=false;
    let frame=0;
    let last=0;
    let painted=-1;
    let pointer=0;
    let tilt=0;
    let mobile=false;
    function resize() {
      mobile=canvas.clientWidth<760 && canvas.clientWidth/canvas.clientHeight<1.1;
      setPortrait(mobile);
      paint=landscape(backdrop);
      model?.resize(canvas.clientWidth,canvas.clientHeight);
      painted=-1;
    }
    function motion() {setReduced(preference.matches);painted=-1;}
    function animate(now:number) {
      frame=requestAnimationFrame(animate);
      if(now-last<1000/60-1) return;
      const elapsed=Math.min(.1,(now-last)/1000);
      last=now;
      if(ride.playing && ride.target>=ride.position) ride.target=clamp(ride.target+elapsed/duration);
      const delta=ride.target-ride.position;
      const progress = Math.abs(delta)<.0002 || preference.matches ? ride.target : ride.position+delta*(1-Math.exp(-elapsed*6));
      ride.position=progress;
      if(progress===1 && ride.playing) play(false);
      if(progress!==painted) {
        paint(progress);
        audio.current?.altitude(progress,ride.playing);
        setProgress(progress);
      } else if(preference.matches) return;
      painted=progress;
      tilt+=(pointer-tilt)*.075;
      const [left,top]=coordinates(mobile,progress);
      model?.draw(preference.matches ? 0 : now/1000,preference.matches ? 0 : tilt,left,top,progress);
    }
    function wheel(event:WheelEvent) {
      if(event.ctrlKey || !event.deltaY) return;
      const pixels=event.deltaY*(event.deltaMode===1 ? 16 : event.deltaMode===2 ? innerHeight : 1);
      seek(ride.target+pixels/Math.max(2100,innerHeight*3));
    }
    function key(event:KeyboardEvent) {
      if(event.metaKey || event.altKey || event.ctrlKey || event.target instanceof HTMLInputElement) return;
      if(['ArrowRight','ArrowUp'].includes(event.key)) seek(ride.target+.05);
      if(['ArrowLeft','ArrowDown'].includes(event.key)) seek(ride.target-.05);
      if(event.key==='Home') seek(0);
      if(event.key==='End') seek(1);
    }
    function move(event:PointerEvent) {pointer=event.clientX/innerWidth*2-1;}
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    motion();
    preference.addEventListener('change',motion);
    window.addEventListener('wheel',wheel,{passive:true});
    window.addEventListener('keydown',key);
    window.addEventListener('pointermove',move);
    import('./gondola').then(({createGondola})=>{
      if(disposed) return;
      model=createGondola(canvas);
      model.resize(canvas.clientWidth,canvas.clientHeight);
      painted=-1;
    }).catch(()=>{if(!disposed) setFallback(true);});
    resize();
    frame=requestAnimationFrame(animate);
    return ()=>{
      disposed=true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      preference.removeEventListener('change',motion);
      window.removeEventListener('wheel',wheel);
      window.removeEventListener('keydown',key);
      window.removeEventListener('pointermove',move);
      model?.dispose();
      audio.current?.dispose();
    };
  },[]);

  const [left,top]=coordinates(portrait,progress);
  const location={left:`${left*100}%`,top:`${top*100}%`};
  const frame=fallbackFrames.reduce((closest,value,index)=>Math.abs(value-progress)<Math.abs(fallbackFrames[closest]-progress) ? index : closest,0);
  const fallbackPosition=`${frame%4*100/3}% ${Math.floor(frame/4)*100/3}%`;
  const gestures = {
    onPointerDown(event:React.PointerEvent<HTMLElement>) {
      if(!event.isPrimary || event.button!==0 || (event.target as Element).closest('a,input,button:not(.cabin)')) return;
      drag.current={left:event.clientX,top:event.clientY,position:timeline.current.position};
      moved.current=false;
      (event.target as Element).setPointerCapture(event.pointerId);
    },
    onPointerMove(event:React.PointerEvent) {
      if(!event.isPrimary || !drag.current) return;
      const horizontal=event.clientX-drag.current.left;
      const vertical=drag.current.top-event.clientY;
      if(Math.hypot(horizontal,vertical)<5 && !moved.current) return;
      moved.current=true;
      seek(drag.current.position+(Math.abs(horizontal)>Math.abs(vertical) ? horizontal/innerWidth : vertical/innerHeight));
    },
    onLostPointerCapture(){drag.current=null;},
  };
  return {sky,cabin,location,progress,playing,sound,enableSound,seek,toggle,gestures,fallback,fallbackPosition,reduced,
    tap:()=>{if(!moved.current) toggle();}};
}

function coordinates(portrait:boolean,progress:number) {
  const ascent=smooth(.124,.812,progress);
  const landing=smooth(.747,.84,progress);
  const summit=smooth(.91,1,progress);
  return portrait
    ? [.34+.31*ascent-.425*landing-.129*summit,.688-.08*ascent+.085*landing-.056*summit]
    : [.575+.183*ascent-.215*landing-.102*summit,.591-.173*ascent+.147*landing-.04*summit];
}

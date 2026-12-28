import {width,height,colors,knot,newFrames,pixels,signal,registerMarks,printSvg,cellAt,columns,rows,samples} from './instruments.mjs';

import {encodePrint, decodePrint} from './share-print.mjs';

const desk=document.querySelector('[data-desk]');
const canvas=desk.querySelector('canvas');
const ctx=canvas.getContext('2d');
const dial=desk.querySelector('input');
const output=desk.querySelector('output');
const title=desk.querySelector('[data-title]');
const help=desk.querySelector('[data-help]');
const readout=desk.querySelector('[data-readout]');
const play=desk.querySelector('[data-play]');
const tabs=[...desk.querySelectorAll('[data-mode]')];
const labels={
  knot:{name:'Knot press',dial:'Rotation',max:359,help:'Drag the sculpture to turn it, or use the rotation slider.'},
  pixels:{name:'Sprite film',dial:'Frame',max:4,help:'Tap a cell to redraw the moth. With the canvas focused, use arrow keys and Space.'},
  signal:{name:'Signal rake',dial:'Cutoff',max:100,help:'Move the cutoff to isolate peaks in a fixed sequence of 96 sample values.'}
};
const settings={knot:22,pixels:1,signal:48};
const shared=decodePrint(new URL(location.href).searchParams.get('print'));
if(shared)settings[shared.mode]=shared.value;
const frames=shared?.frames||newFrames();
const media=matchMedia('(prefers-reduced-motion: reduce)');
let mode='knot',cursor=87,playing=false,drag=null,raf=0,previous=0;
let shapes=[];
function setPlaying(on) {
  playing=on;
  play.textContent=on?'Pause':'Play';
  play.setAttribute('aria-pressed',String(on));
  cancelAnimationFrame(raf);
  previous=0;
  if(on) raf=requestAnimationFrame(tick);
}
function tick(time) {
  if(!playing) return;
  if(time-previous>(mode==='pixels'?210:58)){
    previous=time;
    if(mode==='pixels') settings.pixels=settings.pixels%4+1;
    else settings[mode]=(settings[mode]+(mode==='knot'?2:1))%(labels[mode].max+1);
    paint();
  }
  raf=requestAnimationFrame(tick);
}
function strokeShape(s){
  ctx.beginPath();
  s.points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
  if(s.closed)ctx.closePath();
  if(s.fill!=='none'){ctx.fillStyle=s.fill;ctx.fill();}
  ctx.lineWidth=s.weight;ctx.strokeStyle=s.stroke;ctx.stroke();
}
function paint(){
  const field=desk.querySelector('[data-share-field]');
  if(!field.hidden)field.hidden=true;
  const status=desk.querySelector('[data-share-status]');
  if(status.textContent)status.textContent='';
  const value=settings[mode];
  dial.value=String(value);
  output.value=mode==='knot'?value+'°':mode==='pixels'?value+' / 4':String(value);
  dial.setAttribute('aria-valuetext',output.value);
  shapes=mode==='knot'?knot(value):mode==='pixels'?pixels(frames[value-1]):signal(value);
  ctx.fillStyle=colors[mode];ctx.fillRect(0,0,width,height);
  ctx.lineJoin='round';registerMarks().forEach(strokeShape);shapes.forEach(strokeShape);
  if(mode==='pixels' && document.activeElement===canvas){
    const i=cursor;ctx.strokeStyle='#1362be';ctx.lineWidth=3;
    ctx.strokeRect(145+(i%columns)*22,69+Math.floor(i/columns)*22,20,20);
  }
  readout.textContent=mode==='signal'?samples.filter(x=>x>=value).length+' / 96 above or equal':mode==='pixels'?frames[value-1].filter(Boolean).length+' lit cells':'2 turns / 3 lobes';
}
function resize(){
  const size=canvas.getBoundingClientRect();
  const ratio=Math.min(devicePixelRatio||1,2);
  canvas.width=Math.max(1,Math.round(size.width*ratio));
  canvas.height=Math.max(1,Math.round(size.height*ratio));
  ctx.setTransform(canvas.width/width,0,0,canvas.height/height,0,0);
  paint();
}
function select(next){
  setPlaying(false);
  mode=next;
  const info=labels[mode];
  desk.dataset.active=mode;
  title.textContent=info.name;
  help.textContent=info.help;
  desk.querySelector('[data-dial-name]').textContent=info.dial;
  dial.min=mode==='pixels'?'1':'0';dial.max=String(info.max);
  tabs.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.mode===mode)));
  canvas.setAttribute('aria-label',info.name+'. '+info.help);
  canvas.tabIndex=mode==='pixels'?0:-1;
  paint();
}
if(ctx){
  desk.querySelectorAll('[data-enhance]').forEach(el=>el.hidden=false);
  desk.querySelector('[data-still]').hidden=true;
  desk.dataset.ready='yes';
  tabs.forEach(button=>button.addEventListener('click',()=>select(button.dataset.mode)));
  dial.addEventListener('input',()=>{setPlaying(false);settings[mode]=Number(dial.value);paint();});
  play.addEventListener('click',()=>setPlaying(!playing));
  canvas.addEventListener('pointerdown',event=>{
    const box=canvas.getBoundingClientRect();
    if(mode==='pixels'){
      const i=cellAt((event.clientX-box.left)*width/box.width,(event.clientY-box.top)*height/box.height);
      if(i>=0){setPlaying(false);cursor=i;const bits=frames[settings.pixels-1];bits[i]=!bits[i];paint();}
    } else if(mode==='knot'){
      setPlaying(false);drag={id:event.pointerId,x:event.clientX,value:settings.knot};
      canvas.setPointerCapture(event.pointerId);
    }
  });
  canvas.addEventListener('pointermove',event=>{
    if(mode==='knot' && drag?.id===event.pointerId){
      settings.knot=((Math.round(drag.value+(event.clientX-drag.x)*.8)%360)+360)%360;paint();
    }
  });
  canvas.addEventListener('lostpointercapture',()=>{drag=null;});
  canvas.addEventListener('keydown',event=>{
    if(mode!=='pixels')return;
    const x=cursor%columns,y=Math.floor(cursor/columns);
    const moves={ArrowLeft:[x-1,y],ArrowRight:[x+1,y],ArrowUp:[x,y-1],ArrowDown:[x,y+1]};
    if(event.key===' ' || event.key==='Enter'){
      const bits=frames[settings.pixels-1];bits[cursor]=!bits[cursor];
    }else if(moves[event.key]){
      const [a,b]=moves[event.key];cursor=Math.max(0,Math.min(rows-1,b))*columns+Math.max(0,Math.min(columns-1,a));
    }else return;
    event.preventDefault();setPlaying(false);paint();
    canvas.setAttribute('aria-label','Sprite film. Cell '+(cursor%columns+1)+', '+(Math.floor(cursor/columns)+1)+'. '+(frames[settings.pixels-1][cursor]?'Lit.':'Blank.')+' Arrow keys move. Space draws.');
  });
  canvas.addEventListener('focus',paint);canvas.addEventListener('blur',paint);
  desk.querySelector('[data-save]').addEventListener('click',()=>{
    const url=URL.createObjectURL(new Blob([printSvg(mode,shapes)],{type:'image/svg+xml;charset=utf-8'}));
    const link=document.createElement('a');link.href=url;link.download='switchyard-'+mode+'-'+settings[mode]+'.svg';
    document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
  });
  media.addEventListener('change',()=>{if(media.matches)setPlaying(false);});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)setPlaying(false);});
  new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)setPlaying(false);}).observe(desk);
  desk.querySelector('[data-copy]').addEventListener('click',async()=>{
    setPlaying(false);
    const url=new URL(location.href);
    url.hash='';url.search='';url.searchParams.set('print',encodePrint(mode,settings[mode],frames));
    const message=desk.querySelector('[data-share-status]');
    try{
      await navigator.clipboard.writeText(url.href);
      message.textContent='Link copied. It opens this exact print.';
    }catch{
      const field=desk.querySelector('[data-share-field]');
      field.hidden=false;field.value=url.href;field.focus();field.select();
      message.textContent='Copy the selected print link.';
    }
  });
  select(shared?.mode||'knot');resize();new ResizeObserver(resize).observe(canvas);
  if(!shared&&!media.matches)setPlaying(true);
}

const filters=document.querySelector('[data-filters]');
if(filters){
  filters.hidden=false;
  filters.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button)return;
    for(const item of filters.querySelectorAll('button'))item.setAttribute('aria-pressed',String(item===button));
    for(const project of document.querySelectorAll('[data-category]'))project.hidden=button.value!=='all'&&project.dataset.category!==button.value;
  });
}

// All three exhibits share a 640 × 400 print surface.
export const width = 640;
export const height = 400;
export const colors = { knot: '#dcd6f5', pixels: '#f5bc9a', signal: '#c5dded' };
const tau = 2 * Math.PI;
const ink = '#211d30';
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
const dot = (a, b) => a.reduce((sum, n, i) => sum + n * b[i], 0);
const unit = a => a.map(n => n / Math.hypot(...a));
const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
const face = (points, fill, stroke = fill, weight = .8) => ({points, fill, stroke, weight, closed: true});
const line = (points, stroke, weight = 1) => ({points, fill: 'none', stroke, weight, closed: false});
const rect = (x, y, w, h, color) => face([[x,y],[x+w,y],[x+w,y+h],[x,y+h]], color);

function centre(t) {
  const radius = 1.56 + .65 * Math.cos(3 * t);
  return [radius * Math.cos(2 * t), radius * Math.sin(2 * t), .92 * Math.sin(3 * t)];
}
const segments = 108;
const sides = 16;
const tube = Array.from({length: segments}, (_, i) => {
  const t = i * tau / segments;
  const c = centre(t);
  const previous = centre(t - .001);
  const tangent = unit(centre(t + .001).map((n,j) => n - previous[j]));
  const axis = unit(cross(tangent, [0,0,1]));
  const other = cross(tangent, axis);
  return Array.from({length: sides}, (_, j) => c.map((n,k) => n + .31 * (axis[k] * Math.cos(j*tau/sides) + other[k] * Math.sin(j*tau/sides))));
});

export function knot(turn = 22) {
  const angle = turn * Math.PI / 180;
  const ca = Math.cos(angle), sa = Math.sin(angle);
  const tilt = .52, ct = Math.cos(tilt), st = Math.sin(tilt);
  const spin = -.29, cs = Math.cos(spin), ss = Math.sin(spin);
  const rings = tube.map(ring => ring.map(([x,y,z]) => {
    const a = x*ca - z*sa, b = x*sa + z*ca;
    const h = y*ct - b*st, depth = y*st + b*ct;
    return [a*cs - h*ss, a*ss + h*cs, depth];
  }));
  const faces = [];
  const light = unit([-.45,-.7,1]);
  for (let i=0; i<segments; i++) {
    const next = rings[(i+1) % segments];
    for (let j=0; j<sides; j++) {
      const k=(j+1) % sides;
      const verts=[rings[i][j],next[j],next[k],rings[i][k]];
      const [a,b,c]=verts;
      const normal=unit(cross(b.map((v,n)=>v-a[n]),c.map((v,n)=>v-a[n])));
      const facing = normal[2] < 0 ? normal.map(n => -n) : normal;
      const shine = clamp(dot(facing,light),0,1);
      const rgb = [83+169*shine,22+104*shine,29+42*shine].map(Math.round);
      const fill='rgb('+rgb.join(',')+')';
      const points=verts.map(([x,y])=>[320+84*x,200+76*y]);
      const depth=verts.reduce((s,v)=>s+v[2],0)/4;
      faces.push({depth, body:face(points,fill), rib:i%2===0 ? line([points[0],points[3]],'#592f38',.85) : null});
    }
  }
  faces.sort((a,b)=>a.depth-b.depth);
  return faces.flatMap(f=>f.rib ? [f.body,f.rib] : [f.body]);
}

export const columns=16, rows=12;
const wings=[
  ['100001','110011','111111','011111','001111','000111'],
  ['000001','100011','110111','111111','011111','001111'],
  ['000001','000011','100111','110111','111111','011111'],
  ['000001','100011','110111','111111','011111','001111']
];
export function newFrames() {
  return wings.map(pattern => Array.from({length: rows*columns}, (_,i) => {
    const x=i%columns, y=Math.floor(i/columns);
    const side=x<8 ? x : columns-1-x;
    if (y===1) return side===6;
    if (y>=3 && y<9 && side>0 && side<=6) return pattern[y-3][side-1]==='1';
    if (side===7 && y>=3 && y<=9) return true;
    return y===9 && side>=3 && side<=5;
  }));
}
export const grid = {x:144,y:68,step:22};
export function cellAt(x,y) {
  const col=Math.floor((x-grid.x)/grid.step), row=Math.floor((y-grid.y)/grid.step);
  return col>=0 && col<columns && row>=0 && row<rows ? row*columns+col : -1;
}
export function pixels(bits, cursor=-1) {
  const out=[];
  bits.forEach((on,i) => {
    const x=grid.x+(i%columns)*grid.step, y=grid.y+Math.floor(i/columns)*grid.step;
    out.push(rect(x+1,y+1,20,20,on ? '#2f2449' : '#efae8c'));
    if (i===cursor) out.push(line([[x+1,y+1],[x+21,y+1],[x+21,y+21],[x+1,y+21],[x+1,y+1]],'#145ec3',3));
  });
  return out;
}
export const samples=Array.from({length:96},(_,i)=>{
  const bump=(at,w,amplitude)=>amplitude*Math.exp(-((i-at)**2)/(w*w));
  return Math.round(13+7*Math.sin(i*.37)+4*Math.cos(i*.98)+bump(19,3,58)+bump(41,5,39)+bump(61,3,78)+bump(77,4,48));
});
export function signal(cutoff) {
  const out=[], thresholdY=314-cutoff*2.35;
  for(let i=0;i<samples.length;i++){
    const value=samples[i], x=75+i*5.15, top=314-value*2.35;
    out.push(line([[x,314],[x,top]],value>=cutoff ? '#bd3b18' : '#423583',3));
  }
  for(let x=67;x<572;x+=13)out.push(line([[x,thresholdY],[x+7,thresholdY]],ink,1.4));
  return out;
}
export function registerMarks(){
  const out=[];
  for(const x of [35,605]) for(const y of [39,361]){
    out.push(line([[x-6,y],[x+6,y]],'#716b7c'),line([[x,y-6],[x,y+6]],'#716b7c'));
  }
  return out;
}
export function printSvg(mode, shapes) {
  const marks=registerMarks().concat(shapes);
  const paths=marks.map(s=>{
    const d=s.points.map(([x,y], i)=>(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)).join('')+(s.closed?'Z':'');
    return '<path d="'+d+'" fill="'+s.fill+'" stroke="'+s.stroke+'" stroke-width="'+s.weight+'" stroke-linejoin="round"/>';
  }).join('');
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" width="640" height="400"><rect width="640" height="400" fill="'+colors[mode]+'"/>'+paths+'</svg>';
}

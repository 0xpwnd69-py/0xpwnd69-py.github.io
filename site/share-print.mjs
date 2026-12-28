const limits={knot:[0,359],pixels:[1,4],signal:[0,100]};

export function encodePrint(mode, value, frames){
  const parts=[mode,value];
  if(mode==='pixels'){
    for(const frame of frames) {
      let hex='';
      for(let i=0;i<frame.length;i+=4){
        const nibble=frame.slice(i,i+4).reduce((a,b)=>a*2+Number(b),0);
        hex+=nibble.toString(16);
      }
      parts.push(hex);
    }
  }
  return parts.join('.');
}
export function decodePrint(raw){
  if(!raw||raw.length>210) return null;
  const [mode,number,...packed]=raw.split('.');
  if(!Object.hasOwn(limits,mode)||!/^\d{1,3}$/.test(number))return null;
  const value=Number(number),[lo,hi]=limits[mode];
  if(value<lo||value>hi)return null;
  if(mode!=='pixels')return packed.length?null:{mode,value};
  if(packed.length!==4||packed.some(hex=>!/^[0-9a-f]{48}$/.test(hex)))return null;
  const frames=packed.map(hex=>Array.from(hex).flatMap(digit=>{
    const n=parseInt(digit,16);
    return [8,4,2,1].map(bit=>Boolean(n&bit));
  }));
  return {mode,value,frames};
}
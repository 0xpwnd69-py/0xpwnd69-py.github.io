import assert from 'node:assert/strict';
import test from 'node:test';
import {knot,pixels,newFrames,cellAt,samples,signal,printSvg} from './instruments.mjs';
test('print geometry is deterministic and turns in three dimensions',()=>{
  const first=knot(22);
  assert.deepEqual(knot(22),first);
  assert.notDeepEqual(knot(70),first);
  for(const shape of first)for(const point of shape.points) assert.ok(point.every(Number.isFinite));
  assert.match(printSvg('knot',first),/^<svg[^>]*xmlns=/);
});
test('pixel frames are independent and cell hits respect all edges',()=>{
  const frames=newFrames();
  assert.equal(frames.length,4);
  assert.ok(frames.every(frame=>frame.length===192));
  const prior=frames[1][22];frames[0][22]=!prior;assert.equal(frames[1][22],prior);
  assert.equal(cellAt(144,68),0);assert.equal(cellAt(495,331),191);
  assert.equal(cellAt(496,330),-1);assert.equal(cellAt(143,68),-1);
  assert.notDeepEqual(pixels(frames[0]),pixels(frames[2]));
});
test('changing the threshold classifies the displayed samples',()=>{
  const counted=value=>signal(value).filter(shape=>shape.stroke==='#bd3b18').length;
  assert.equal(counted(0),96);assert.equal(counted(100),0);
  assert.equal(counted(48),samples.filter(n=>n>=48).length);
});
import {encodePrint,decodePrint} from './share-print.mjs';
test('shared prints preserve the exact four frames and reject malformed input',()=>{
  const frames=newFrames();frames[1][13]=!frames[1][13];
  assert.deepEqual(decodePrint(encodePrint('pixels',2,frames)),{mode:'pixels',value:2,frames});
  assert.deepEqual(decodePrint('knot.22'),{mode:'knot',value:22});
  for(const bad of ['knot.400','signal.-2','pixels.4','__proto__.1','signal.2.extra','knot.x'])assert.equal(decodePrint(bad),null);
});
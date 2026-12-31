import test from 'node:test';
import assert from 'node:assert/strict';
import {workstationParts} from '../src/engine/workstation.js';
const table={id:'sample',center:[3,.375,4],size:[1.2,.75,.8],rotation:Math.PI/2};
test('workstation follows table rotation, stays in footprint and leaves legs on floor',()=>{
  const before=structuredClone(table);
  for(const height of [70,90,118]){
    const parts=workstationParts(table,height);
    for(const p of parts){
      assert.equal(p.rotation,table.rotation);
      assert.ok(Math.abs(p.center[0]-3)+p.size[2]/2<=.401);
      assert.ok(Math.abs(p.center[2]-4)+p.size[0]/2<=.601);
      assert.ok(p.center[1]-p.size[1]/2>=-1e-8);
      assert.ok(p.size.every(n=>n>0));
    }
    const top=parts.find(p=>p.size[0]===table.size[0]);
    assert.ok(Math.abs(top.center[1]+top.size[1]/2-height/100)<1e-8);
  }
  assert.deepEqual(table,before);
});
test('reject invalid workstation dimensions',()=>{
  for(const height of [69,119,NaN,Infinity])assert.throws(()=>workstationParts(table,height),RangeError);
  assert.throws(()=>workstationParts({...table,size:[.5,.75,.8]},80),RangeError);
});

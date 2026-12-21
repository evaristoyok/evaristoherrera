import test from 'node:test';
import assert from 'node:assert/strict';
import {arbitration,bits,schedule} from '../src/data/simulations.ts';
test('lower standard CAN identifier wins, equal identifiers tie',()=>{assert.equal(arbitration(0,2047),1);assert.equal(arbitration(2047,0),2);assert.equal(arbitration(3,3),0);assert.throws(()=>arbitration(2048,0));assert.equal(bits(7).join(''),'00000000111');});
test('worker makespan and assignment',()=>{const result=schedule(7,3,120);assert.equal(result.total,360);assert.equal(result.lanes.flat().length,7);assert.deepEqual(result.lanes[0].map(j=>j.start),[0,120,240]);});

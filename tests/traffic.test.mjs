import {test} from 'node:test';
import assert from 'node:assert/strict';
import {carX, carLength, count} from '../src/episodes/ep001-maths/traffic.mjs';
test('illustrative trajectories move forward and preserve clearance for the whole proof', () => {
  for (let f=0; f<450; f++) for (let i=0; i<count; i++) {
    const x=carX(i,f/30);
    assert.ok(carX(i,(f+1)/30)>x, `reversal at ${f}, ${i}`);
    if (i) assert.ok(x-carX(i-1,f/30)>carLength, `overlap at ${f}, ${i}`);
  }
});

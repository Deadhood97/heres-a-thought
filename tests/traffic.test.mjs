import {test} from 'node:test';
import assert from 'node:assert/strict';
import {carX, carLength, count} from '../src/episodes/ep001-maths/traffic.mjs';
test('illustrative trajectories move forward and preserve clearance for the whole proof', () => {
  for (let f=0; f<600; f++) for (let i=0; i<count; i++) {
    const x=carX(i,f/30);
    assert.ok(carX(i,(f+1)/30)>x, `reversal at ${f}, ${i}`);
    if (i) assert.ok(x-carX(i-1,f/30)>carLength, `overlap at ${f}, ${i}`);
  }
});
test('compression center travels upstream and spacing contracts there', async () => {
  const {waveCenter} = await import('../src/episodes/ep001-maths/traffic.mjs');
  assert.ok(waveCenter(6) < waveCenter(0));
  const gaps = Array.from({length: count-1}, (_, i) => carX(i+1, 3)-carX(i, 3));
  assert.ok(Math.min(...gaps) < 0.6 * Math.max(...gaps));
});

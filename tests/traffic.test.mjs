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
test('density curve derives from the same map and its peak moves upstream', async () => {
  const {densitySample, waveCenter} = await import('../src/episodes/ep001-maths/traffic.mjs');
  for (const seconds of [0, 2, 5]) {
    const peak = densitySample(900 - 25 * seconds, seconds);
    assert.ok(Math.abs(peak.x - waveCenter(seconds)) < 1e-9);
    assert.ok(peak.relativeDensity > densitySample(100, seconds).relativeDensity);
  }
});
test('plotted relative density is the inverse local stretch of the trajectory map', async () => {
  const {densitySample} = await import('../src/episodes/ep001-maths/traffic.mjs');
  for (const seconds of [0, 2.5, 5]) for (const s of [200, 500, 800, 1100]) {
    const epsilon = 0.01;
    const derivative = (densitySample(s + epsilon, seconds).x - densitySample(s - epsilon, seconds).x) / (2 * epsilon);
    assert.ok(Math.abs(densitySample(s, seconds).relativeDensity * derivative - 1) < 1e-7);
  }
});

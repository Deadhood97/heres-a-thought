import {test} from 'node:test';
import assert from 'node:assert/strict';
import {carX, waveX} from '../src/traffic.ts';

test('cars move forward without overlapping while compression travels upstream', () => {
  for (let frame=0; frame<420; frame++) {
    const t=frame/30;
    for (let i=1; i<28; i++) {
      assert.ok(carX(i,(frame+1)/30)>carX(i,t));
      assert.ok(carX(i,t)-carX(i-1,t)>38);
    }
    assert.ok(waveX(t+1/30)<waveX(t));
  }
});

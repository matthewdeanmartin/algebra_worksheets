import assert from 'node:assert/strict';
import test from 'node:test';
import { equationText, generate } from '../web/generator.js';

test('web seeds reproduce the same equations', () => {
  assert.deepEqual(generate(12, 'standard', 'class 1'), generate(12, 'standard', 'class 1'));
  assert.notDeepEqual(generate(12, 'standard', 'class 1'), generate(12, 'standard', 'class 2'));
});

for (const [level, min, max, coefficient] of [['starter', 0, 5, 4], ['standard', -10, 10, 9], ['challenge', -20, 20, 15]]) {
  test(level + ' systems have unique integer solutions and isolate cleanly', () => {
    for (let seed = 0; seed < 50; seed++) {
      const problems = generate(100, level, String(seed));
      assert.equal(problems.length, 100);
      for (const { equations: [[a,b,r],[c,d,s]], solution: [x,y] } of problems) {
        assert.ok([x,y].every(v => Number.isInteger(v) && v >= min && v <= max));
        assert.ok([a,b,c,d].every(v => Number.isInteger(v) && v !== 0 && Math.abs(v) <= coefficient));
        assert.ok(Math.abs(a) === 1 || Math.abs(b) === 1);
        assert.notEqual(a*d - b*c, 0);
        assert.equal(a*x + b*y, r);
        assert.equal(c*x + d*y, s);
      }
    }
  });
}

test('equations format negative and unit coefficients', () => {
  assert.equal(equationText([-1,-3,-5]), '−x − 3y = −5');
  assert.equal(equationText([2,1,0]), '2x + y = 0');
});

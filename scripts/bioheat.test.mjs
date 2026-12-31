import { test } from 'node:test';
import assert from 'node:assert/strict';
import { solve } from '../src/lib/bioheat.ts';

const end = (c) => solve(c).center.at(-1);
const near = (a, b, tol) => assert.ok(Math.abs(a - b) < tol, `${a} vs ${b}`);

test('matches the values printed in the TFEC paper', () => {
  near(end({ radiusMm: 10, perfusion: 0.005, heatKw: 50 }), 38.382, 0.05); // time-step study, Table 2
  near(end({ radiusMm: 5, perfusion: 0.02, heatKw: 20, k: 0.65 }), 37.16, 0.05); // coolest of the 625 cases
  near(end({ radiusMm: 25, perfusion: 0.001, heatKw: 100, k: 0.45 }), 43.5, 0.05); // hottest
});

test('more blood flow cools, more heating warms', () => {
  const base = { radiusMm: 10, perfusion: 0.005, heatKw: 50 };
  assert.ok(end({ ...base, perfusion: 0.02 }) < end(base));
  assert.ok(end({ ...base, heatKw: 100 }) > end(base));
});

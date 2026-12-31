import test from 'node:test';
import assert from 'node:assert/strict';
import { LAB_STAGES, sceneAt, stageAt } from '../src/components/exploded-hero/stages.ts';
import { LAYERS, layerHeight } from '../src/components/exploded-hero/layers.ts';

const WEIGHTS = ['open', 'lidOff', 'probes', 'climate', 'emc'];
/** The middle of each stage, where its own effect should be at full strength. */
const MIDDLES = [0.2, 0.43, 0.68, 0.92];

test('lists the four labs in walkthrough order', () => {
  assert.deepEqual(LAB_STAGES.map((s) => s.slug), ['design', 'diagnostics', 'environmental', 'emi-emc']);
});

test('names the stage for any scroll position, including the ends and beyond', () => {
  assert.deepEqual(MIDDLES.map(stageAt), [0, 1, 2, 3]);
  assert.equal(stageAt(-1), 0);
  assert.equal(stageAt(1), 3);
  assert.equal(stageAt(2), 3);
});

test('starts as a closed, plain device', () => {
  const scene = sceneAt(0);
  for (const key of WEIGHTS) assert.equal(scene[key], 0, key);
});

test('shows each lab effect at full strength in the middle of its own stage', () => {
  assert.equal(sceneAt(MIDDLES[0]).open, 1);
  assert.equal(sceneAt(MIDDLES[1]).probes, 1);
  assert.equal(sceneAt(MIDDLES[2]).climate, 1);
  assert.equal(sceneAt(MIDDLES[3]).emc, 1);
});

test('goes from frost to heat during the environmental stage', () => {
  assert.equal(sceneAt(0.58).heat, 0);
  assert.equal(sceneAt(0.72).heat, 1);
});

test('closes the case again before the climate and chamber tests', () => {
  for (const p of [MIDDLES[2], MIDDLES[3]]) {
    assert.equal(sceneAt(p).open, 0);
    assert.equal(sceneAt(p).lidOff, 0);
  }
});

test('keeps every weight between 0 and 1 across the whole scroll', () => {
  for (let i = 0; i <= 200; i += 1) {
    const scene = sceneAt(i / 200);
    for (const key of [...WEIGHTS, 'heat']) assert.ok(scene[key] >= 0 && scene[key] <= 1, `${key} at ${i / 200}`);
  }
});

test('pulls the lower layers down as well as the upper ones up when the device opens', () => {
  const heights = Object.fromEntries(LAYERS.map((layer) => [layer.id, layerHeight(layer, 1, 0)]));
  assert.ok(heights.lid > heights.shield && heights.shield > heights.components);
  assert.ok(heights.board < 0 && heights.base < heights.board, JSON.stringify(heights));
});

test('leaves the board where it is while the lid and shield are lifted for probing', () => {
  for (const layer of LAYERS.filter((l) => ['components', 'board', 'base'].includes(l.id))) {
    assert.equal(layerHeight(layer, 0, 1), 0, layer.id);
  }
});

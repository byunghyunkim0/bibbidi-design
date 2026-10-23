import assert from 'node:assert/strict';
import { getPopoverPosition } from '../src/components/popover/placement.ts';

const anchor = { left: 400, right: 480, top: 300, bottom: 340, width: 80, height: 40 };
const panel = { width: 200, height: 120 };
const viewport = { width: 1000, height: 800 };
const expected = {
  top: [340, 172], 'top-start': [400, 172], 'top-end': [280, 172],
  bottom: [340, 348], 'bottom-start': [400, 348], 'bottom-end': [280, 348],
  left: [192, 260], 'left-start': [192, 300], 'left-end': [192, 220],
  right: [488, 260], 'right-start': [488, 300], 'right-end': [488, 220],
};
for (const [placement, [left, top]] of Object.entries(expected)) {
  const result = getPopoverPosition(anchor, panel, placement, viewport);
  assert.equal(result.left, left, placement);
  assert.equal(result.top, top, placement);
  assert.equal(result.placement, placement);
}

const bottomAnchor = { ...anchor, top: 730, bottom: 770 };
assert.equal(getPopoverPosition(bottomAnchor, panel, 'bottom-end', viewport).placement, 'top-end');
const rightAnchor = { ...anchor, left: 900, right: 980 };
assert.equal(getPopoverPosition(rightAnchor, panel, 'right-start', viewport).placement, 'left-start');

// Collision handling must contain even tall panels and narrow-screen layouts.
for (const view of [viewport, { width: 320, height: 568 }]) {
  const bounds = { width: Math.min(400, view.width - 16), height: 1400 };
  for (const left of [0, view.width / 2, view.width - 40]) {
    for (const top of [0, view.height / 2, view.height - 40]) {
      const rect = { left, right: left + 40, top, bottom: top + 40, width: 40, height: 40 };
      for (const placement of Object.keys(expected)) {
        const result = getPopoverPosition(rect, bounds, placement, view);
        assert(result.left >= 8 && result.left + bounds.width <= view.width - 8, `horizontal containment: ${placement}`);
        assert(result.top >= 8 && result.top + Math.min(bounds.height, result.maxHeight) <= view.height - 8, `vertical containment: ${placement}`);
      }
    }
  }
}
assert.equal(getPopoverPosition(anchor, panel, 'bottom', viewport, -20).top, anchor.bottom);
assert.equal(getPopoverPosition(anchor, panel, 'bottom', viewport, NaN).top, anchor.bottom + 8);
assert.equal(getPopoverPosition(anchor, panel, 'bottom', viewport, 20).top, anchor.bottom + 20);
console.log('Popover placement: 12 positions, flipping, viewport containment, and offset checks passed.');

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getWorkspaceLayout } from '../src/components/workspace-layout/layout.ts';

const tokens = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');
function token(name) {
  const match = tokens.match(new RegExp(`${name}:\\s*([\\d.]+)px;`));
  assert(match, `${name} must be a px layout token`);
  return Number(match[1]);
}
const metrics = {
  md: token('--layout-breakpoint-md'), lg: token('--layout-breakpoint-lg'), xl: token('--layout-breakpoint-xl'),
  category: token('--layout-width-category'), detail: token('--layout-width-detail'),
  mainMin: token('--layout-width-main-min'), gutter: token('--layout-gutter-desktop'),
};
const panelWidth = metrics.mainMin + metrics.gutter + metrics.detail;
const threeColumns = panelWidth + metrics.category + metrics.gutter;
const layout = (viewport, available, navigation = true, aside = true) => getWorkspaceLayout(viewport, available, navigation, aside, metrics);

assert.equal(layout(metrics.md - 1, 2000).isMobile, true);
assert.equal(layout(metrics.md, 2000).isMobile, false);
assert.equal(layout(metrics.lg - 1, 2000).asidePlacement, 'overlay', 'tablet never docks even in an oversized container');
assert.equal(layout(metrics.lg, panelWidth - 0.01).asidePlacement, 'overlay');
assert.equal(layout(metrics.lg, panelWidth).asidePlacement, 'docked');
assert.equal(layout(metrics.xl - 1, 2000).navigationPlacement, 'top');
assert.equal(layout(metrics.xl, threeColumns).navigationPlacement, 'side');
assert.equal(layout(metrics.xl, threeColumns).asidePlacement, 'docked');
assert.equal(layout(metrics.xl, threeColumns - 0.01).asidePlacement, 'overlay');
assert.equal(layout(metrics.xl, panelWidth, false).asidePlacement, 'docked', 'an omitted navigation reserves no width');
assert.equal(layout(metrics.xl, metrics.mainMin).navigationPlacement, 'top', 'a narrow parent also collapses navigation');
assert.equal(layout(metrics.xl, threeColumns, true, false).asidePlacement, 'overlay', 'a closed aside reserves no column');

// Check the actual safety requirement across parent/viewport combinations.
for (const viewport of [320, metrics.md - 1, metrics.md, metrics.lg - 1, metrics.lg, metrics.xl - 1, metrics.xl, 2000]) {
  for (let available = 280; available <= 1800; available += 7.25) {
    for (const navigation of [false, true]) {
      const state = layout(viewport, available, navigation);
      const navigationWidth = state.navigationPlacement === 'side' ? metrics.category + metrics.gutter : 0;
      if (state.asidePlacement === 'docked') {
        assert(viewport >= metrics.lg);
        assert(available - navigationWidth - metrics.detail - metrics.gutter >= metrics.mainMin);
      }
      if (state.navigationPlacement === 'side') assert(viewport >= metrics.xl);
    }
  }
}

// Catch drift between numeric CSS media conditions and token-driven JS behavior.
for (const [file, expected] of [
  ['../src/components/page-container/PageContainer.css', [metrics.md, metrics.lg]],
  ['../src/components/workspace-layout/WorkspaceLayout.css', [metrics.md]],
]) {
  const css = readFileSync(new URL(file, import.meta.url), 'utf8');
  const breakpoints = [...css.matchAll(/@media \(min-width: (\d+)px\)/g)].map((match) => Number(match[1]));
  assert.deepEqual(breakpoints, expected, `${file}: keep CSS breakpoints aligned with tokens`);
}
console.log('Workspace layout: breakpoint boundaries, fractional widths, optional regions, narrow parents, and CSS/token alignment passed.');

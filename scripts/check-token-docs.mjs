import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const root = fileURLToPath(new URL('../', import.meta.url));
const css = await readFile(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');

async function check(cssSource, verify) {
  const server = await createServer({
    root,
    server: { middlewareMode: true, watch: null },
    appType: 'custom',
    plugins: [{
      name: 'token-docs-fixture',
      enforce: 'pre',
      load(id) {
        if (id.endsWith('/src/styles/tokens.css?raw')) return `export default ${JSON.stringify(cssSource)}`;
      },
    }],
  });
  try {
    const typography = await server.ssrLoadModule('/src/docs/content/foundations/typography/typography-data.ts');
    const colors = await server.ssrLoadModule('/src/docs/content/foundations/colors/color-data.ts');
    const { getPage } = await server.ssrLoadModule('/src/docs/registry.ts');
    const render = (slug, tab) => getPage(slug).sections[tab]
      .map(({ Content }) => renderToStaticMarkup(createElement(Content))).join('');
    await verify({ typography, colors, render });
  } finally {
    await server.close();
  }
}

await check(css, ({ typography, colors, render }) => {
  assert.equal(typography.allTypeStyles.length, 9);
  assert.equal(colors.currentColorTokens.length, 37);
  for (const style of typography.allTypeStyles) {
    assert(style.size > 0 && style.lineHeight >= style.size);
    assert(render('typography', 'api').includes(style.token));
  }
  for (const color of colors.currentColorTokens) {
    assert(render('colors', 'api').includes(color.hex));
  }
});

// Change only the CSS input in memory; source files and the running app stay intact.
const changedCss = css
  .replace(/(--font-size-t5:)\s*[^;]+/, '$1 2rem')
  .replace(/(--line-height-t5:)\s*[^;]+/, '$1 1.6')
  .replace(/(--font-weight-medium:)\s*[^;]+/, '$1 600')
  .replace(/(--font-family-brand:)\s*[^;]+/, "$1 'Test Brand', sans-serif")
  .replace(/(--font-weight-black:)\s*[^;]+/, '$1 800')
  .replace(/(--letter-spacing-ui:)\s*[^;]+/, '$1 0.01em')
  .replace(/(--color-palette-gold:)\s*[^;]+/, '$1 #abcdef')
  .replace(/(--color-palette-ink:)\s*[^;]+/, '$1 #123456');

await check(changedCss, ({ typography, colors, render }) => {
  for (const style of [typography.typeStyles[4], typography.mediumStyles[0]]) {
    assert.equal(style.size, 32);
    assert.equal(style.lineHeight, 51.2);
  }
  assert.equal(typography.mediumStyles[0].weight, 600);
  assert.equal(typography.brandStyle.familyName, 'Test Brand');
  assert.equal(typography.brandStyle.weight, 800);
  assert.equal(typography.uiLetterSpacing, '0.01em');
  assert.equal(typography.migrations.find(item => item.previous === 'body').before, '15 / 24');
  assert.equal(typography.migrations.find(item => item.previous === 'body').after, '32 / 51.2');
  assert.equal(colors.basicColors.find(item => item.name === 'Gold').hex, '#ABCDEF');
  assert.equal(colors.brandColors[0].hex, '#ABCDEF');
  assert.equal(colors.currentColorTokens.find(item => item.name === 'stroke-brand-solid').hex, '#ABCDEF');
  assert.equal(colors.currentColorTokens.find(item => item.name === 'stroke-selected').hex, '#123456');
  const overview = render('typography', 'overview');
  const api = render('typography', 'api');
  for (const html of [overview, api]) {
    assert(html.includes('51.2'));
    assert(html.includes('600'));
    assert(html.includes('0.01em'));
  }
  assert(api.includes('Test Brand'));
  for (const tab of ['overview', 'api']) assert(render('colors', tab).includes('#ABCDEF'));
});

console.log('PASS: CSS token changes update previews, API tables, migrations and color aliases.');

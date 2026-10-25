import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { createServer } from 'vite';

const dom = new JSDOM('<div id="mount"></div>', { url: 'http://localhost/' });
const observers = [];
let headerHeight = 120;
class HeaderResizeObserver {
  constructor(callback) { this.callback = callback; observers.push(this); }
  observe(element) { this.element = element; }
  disconnect() { this.disconnected = true; }
}
const originals = new Map();
for (const [key, value] of Object.entries({
  window: dom.window, document: dom.window.document, HTMLElement: dom.window.HTMLElement,
  ResizeObserver: HeaderResizeObserver, IS_REACT_ACT_ENVIRONMENT: true,
})) {
  originals.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
  Object.defineProperty(globalThis, key, { configurable: true, writable: true, value });
}
const originalRect = dom.window.HTMLElement.prototype.getBoundingClientRect;
dom.window.HTMLElement.prototype.getBoundingClientRect = function () {
  if (this.classList.contains('bibbidi-app-layout-header')) return { ...originalRect.call(this), height: headerHeight };
  return originalRect.call(this);
};

const server = await createServer({
  root: fileURLToPath(new URL('../', import.meta.url)),
  server: { middlewareMode: true, watch: null, hmr: false }, appType: 'custom',
});
const { act, createElement: h, createRef } = await import('react');
const { createRoot } = await import('react-dom/client');
const reactRoot = createRoot(document.getElementById('mount'));
try {
  const style = document.createElement('style');
  style.textContent = await readFile(new URL('../src/components/app-layout/AppLayout.css', import.meta.url), 'utf8');
  document.head.append(style);
  const { AppLayout } = await server.ssrLoadModule('/src/components/app-layout/AppLayout.tsx');
  const ref = createRef();
  let scrollEvents = 0;
  const page = (props = {}) => h(AppLayout, {
    id: 'service', className: 'consumer-layout', ref, 'data-modal-scope': '',
    onScroll: () => scrollEvents++, ...props,
  }, h('main', { id: 'content' }, h('input', { 'aria-label': '메모', defaultValue: '기존 입력' })));

  await act(() => reactRoot.render(page()));
  const element = document.getElementById('service');
  assert.equal(ref.current, element);
  assert(element.classList.contains('bibbidi-app-layout'));
  assert(element.classList.contains('consumer-layout'));
  assert(element.hasAttribute('data-modal-scope'));
  assert.equal(element.firstElementChild.tagName, 'MAIN', 'legacy children stay directly under the root');
  assert.equal(observers.length, 0, 'no header means no measurement observer');

  const header = h('header', null, h('a', { href: '#content' }, '본문으로 이동'));
  await act(() => reactRoot.render(page({ header, headerPosition: 'sticky', headerTone: 'fade' })));
  const sticky = element.firstElementChild;
  const input = element.querySelector('input');
  input.value = '작성 중인 메모';
  assert.equal(sticky.nextElementSibling.tagName, 'MAIN', 'header and body share one scroll ancestor');
  assert.equal(dom.window.getComputedStyle(sticky).position, 'sticky');
  assert.equal(dom.window.getComputedStyle(sticky).pointerEvents, 'none', 'the decorative fade area does not intercept content clicks');
  assert.equal(dom.window.getComputedStyle(sticky.firstElementChild).pointerEvents, 'auto', 'header controls remain interactive');
  assert.equal(element.style.getPropertyValue('--app-layout-header-height'), '120px');
  assert.equal(observers.at(-1).element, sticky);

  headerHeight = 176;
  await act(() => observers.at(-1).callback());
  assert.equal(element.style.getPropertyValue('--app-layout-header-height'), '176px', 'wrapped or resized headers update the scroll offset');

  element.scrollTop = 300;
  await act(() => reactRoot.render(page({ header, headerPosition: 'sticky', headerTone: 'solid', scroll: 'contained', hideScrollBar: true })));
  assert.equal(ref.current, element, 'changing modes keeps the root scroll target');
  assert.equal(element.scrollTop, 300);
  assert.equal(element.querySelector('input'), input, 'mode changes do not remount form content');
  assert.equal(input.value, '작성 중인 메모');
  assert.equal(element.dataset.scroll, 'contained');
  assert.equal(dom.window.getComputedStyle(element).overflow, 'auto', 'the root owns contained scrolling');
  assert.equal(dom.window.getComputedStyle(element).scrollbarWidth, 'none');
  assert.notEqual(dom.window.getComputedStyle(document.documentElement).scrollbarWidth, 'none', 'contained mode does not hide a different document scroller');
  assert.equal(sticky.dataset.tone, 'solid');
  await act(() => element.dispatchEvent(new dom.window.Event('scroll')));
  assert.equal(scrollEvents, 1, 'onScroll reaches the actual contained scroll element');

  await act(() => reactRoot.render(page({ header, headerPosition: 'sticky', scroll: 'document', hideScrollBar: true })));
  assert.equal(dom.window.getComputedStyle(document.documentElement).scrollbarWidth, 'none');
  assert.equal(element.scrollTop, 300);
  assert.equal(element.querySelector('input'), input);

  const activeObserver = observers.at(-1);
  await act(() => reactRoot.render(page({ header, headerPosition: 'static' })));
  assert.notEqual(dom.window.getComputedStyle(document.documentElement).scrollbarWidth, 'none', 'disabling the option restores the document scrollbar');
  assert(activeObserver.disconnected);
  assert.equal(dom.window.getComputedStyle(sticky).position, 'relative', 'static headers return to normal flow');
  assert.equal(element.style.getPropertyValue('--app-layout-header-height'), '', 'static headers leave no stale scroll offset');
  await act(() => reactRoot.render(page({ header, headerPosition: 'sticky' })));
  const replacementObserver = observers.at(-1);
  await act(() => reactRoot.render(page()));
  assert(replacementObserver.disconnected);
  assert.equal(element.style.getPropertyValue('--app-layout-header-height'), '');
  assert.equal(element.querySelector('input'), input, 'removing a header preserves the page form');

  // Render the actual documentation sections: API/overview share unique IDs,
  // and the example uses the real component instead of duplicating its markup.
  const { getPage } = await server.ssrLoadModule('/src/docs/registry.ts');
  const doc = getPage('app-layout');
  const sections = [...doc.sections.overview, ...doc.sections.api];
  assert.equal(new Set(sections.map(({ id }) => id)).size, sections.length);
  const { renderToStaticMarkup } = await import('react-dom/server');
  const markup = sections.map(({ Content }) => renderToStaticMarkup(h(Content))).join('');
  assert(markup.includes('app-layout-preview.html'));
  for (const prop of ['headerPosition', 'headerTone', 'contained']) assert(markup.includes(prop));
  const entry = await readFile(new URL('../app-layout-preview.html', import.meta.url), 'utf8');
  assert(entry.includes('/app-layout/examples/preview.tsx'));

  console.log('AppLayout: shared scroll DOM, refs/events, dynamic header measurement/cleanup, preserved form/scroll state and documentation passed.');
} finally {
  await act(() => reactRoot.unmount());
  await server.close();
  dom.window.close();
  for (const [key, descriptor] of originals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else delete globalThis[key];
  }
}

import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { createServer } from 'vite';

const dom = new JSDOM('<div id="mount"></div>', { url: 'http://localhost/' });
const originals = new Map();
for (const [key, value] of Object.entries({ window: dom.window, document: dom.window.document,
  HTMLElement: dom.window.HTMLElement, IS_REACT_ACT_ENVIRONMENT: true })) {
  originals.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
  Object.defineProperty(globalThis, key, { configurable: true, writable: true, value });
}
const server = await createServer({ root: fileURLToPath(new URL('../', import.meta.url)),
  server: { middlewareMode: true, watch: null, hmr: false }, appType: 'custom' });
const { act, createElement: h, createRef } = await import('react');
const { createRoot } = await import('react-dom/client');
const root = createRoot(document.getElementById('mount'));
const key = (element, value, extra = {}) => act(async () => element.dispatchEvent(
  new dom.window.KeyboardEvent('keydown', { key: value, bubbles: true, cancelable: true, ...extra })));
const click = (element) => act(async () => element.click());
const render = (element) => act(async () => root.render(element));
try {
  const { Accordion, AccordionPrimitive: P } = await server.ssrLoadModule('/src/components/accordion/index.ts');
  const standard = (props = {}) => h(Accordion, { key: 'standard', headingLevel: 2, ...props },
    h(Accordion.Item, { value: 'one', title: '첫 항목', description: '보충 설명' }, h('input', { defaultValue: '초기 값' })),
    h(Accordion.Item, { value: 'disabled', title: '비활성', disabled: true }, '내용'),
    h(Accordion.Item, { value: 'two', title: '둘째 항목' }, '다른 내용'));
  await render(standard());
  let buttons = document.querySelectorAll('[data-bibbidi-accordion-trigger]');
  const first = buttons[0];
  const second = buttons[2];
  assert.equal(first.closest('h2').textContent, '첫 항목보충 설명');
  assert.equal(document.getElementById(first.getAttribute('aria-labelledby')).textContent, '첫 항목');
  assert.equal(document.getElementById(first.getAttribute('aria-describedby')).textContent, '보충 설명');
  const content = document.getElementById(first.getAttribute('aria-controls'));
  assert.equal(content.getAttribute('aria-labelledby'), first.id);
  assert(content.hidden);
  await click(first);
  assert(!content.hidden);
  const input = content.querySelector('input');
  input.value = '작성 중';
  await click(second);
  assert(content.hidden, 'single mode closes the previous item');
  await click(first);
  assert.equal(content.querySelector('input'), input);
  assert.equal(input.value, '작성 중', 'closing preserves mounted content');
  first.focus(); await key(first, 'ArrowDown'); assert.equal(document.activeElement, second);
  await key(second, 'ArrowDown'); assert.equal(document.activeElement, first);
  await key(first, 'End'); assert.equal(document.activeElement, second);
  await key(second, 'Home'); assert.equal(document.activeElement, first);
  await key(first, 'ArrowDown', { isComposing: true }); assert.equal(document.activeElement, first);
  await render(standard({ onKeyDown: (event) => event.preventDefault() }));
  first.focus(); await key(first, 'ArrowDown'); assert.equal(document.activeElement, first);
  await render(standard({ type: 'multiple', onKeyDown: undefined }));
  await click(second);
  assert(!content.hidden);
  assert.equal(second.getAttribute('aria-expanded'), 'true');

  const triggerRef = createRef();
  const itemRef = createRef();
  const contentRef = createRef();
  const groupRef = createRef();
  const changes = [];
  const custom = (value, disabled = false, rootDisabled = false) => h(P.Root, {
    key: 'custom', ref: groupRef, value, disabled: rootDisabled, headingLevel: 4,
    onValueChange: (next) => changes.push(next),
  }, h(P.Item, { ref: itemRef, value: 'custom', disabled },
    h('div', null, h(P.Header, null, h(P.Trigger, { ref: triggerRef }, '별도 제목')), h('span', null, '별도 요약')),
    h(P.Content, { ref: contentRef, style: { display: 'grid' } }, h('input', { defaultValue: '사용자 내용' }))),
  h(P.Item, { value: 'fallback' }, h(P.Header, null, h(P.Trigger, null, '대체 제목')), h(P.Content, null, '본문')));
  await render(custom(['custom']));
  assert.equal(triggerRef.current.closest('h4').textContent, '별도 제목');
  assert.equal(triggerRef.current.textContent, '별도 제목', 'summary is outside the native button');
  assert.equal(itemRef.current.getAttribute('data-state'), 'open');
  assert.equal(document.querySelector('.bibbidi-accordion'), null, 'primitives do not opt into standard styles');
  await click(triggerRef.current);
  assert.deepEqual(changes, [[]]);
  assert.equal(triggerRef.current.getAttribute('aria-expanded'), 'true', 'controlled values require a parent update');
  contentRef.current.querySelector('input').focus();
  await render(custom([]));
  assert.equal(document.activeElement, triggerRef.current, 'external collapse restores trigger focus');
  assert.equal(contentRef.current.style.display, 'none', 'custom display styles cannot expose collapsed content');
  await render(custom(['custom']));
  assert.equal(contentRef.current.style.display, 'grid', 'opening restores the consumer display style');
  contentRef.current.querySelector('input').focus();
  await render(custom([], true));
  const fallback = document.querySelectorAll('[data-bibbidi-accordion-trigger]')[1];
  assert.equal(document.activeElement, fallback, 'disabled trigger falls back to another enabled trigger');
  await render(custom(['custom']));
  assert.equal(contentRef.current.style.display, 'grid', 'opening restores the consumer display style');
  contentRef.current.querySelector('input').focus();
  await render(custom([], false, true));
  assert.equal(document.activeElement, groupRef.current, 'fully disabled group remains a focus fallback');
  assert.equal(changes.length, 1, 'external updates and disabled actions do not emit changes');
  await click(triggerRef.current);
  assert.equal(changes.length, 1);

  await render(h(P.Root, { key: 'nested' },
    h(P.Item, { value: 'outer' }, h(P.Header, null, h(P.Trigger, null, '바깥 첫째')),
      h(P.Content, null, h(Accordion, { defaultValue: [] },
        h(Accordion.Item, { value: 'inner', title: '안쪽' }, '안쪽 본문')))),
    h(P.Item, { value: 'other' }, h(P.Header, null, h(P.Trigger, { onClick: (event) => event.preventDefault() }, '바깥 둘째')), h(P.Content, null, '본문'))));
  buttons = document.querySelectorAll('[data-bibbidi-accordion-trigger]');
  await click(buttons[0]);
  buttons[0].focus(); await key(buttons[0], 'ArrowDown');
  assert.equal(document.activeElement, buttons[2], 'outer navigation skips nested Accordion triggers');
  buttons[1].focus(); await key(buttons[1], 'ArrowDown');
  assert.equal(document.activeElement, buttons[1], 'nested navigation stays in its own root');
  await click(buttons[2]);
  assert.equal(buttons[2].getAttribute('aria-expanded'), 'false', 'consumer can cancel the trigger action');

  const { getPage } = await server.ssrLoadModule('/src/docs/registry.ts');
  const doc = getPage('accordion');
  const sections = [...doc.sections.overview, ...doc.sections.api];
  assert.equal(new Set(sections.map((section) => section.id)).size, sections.length);
  assert(sections.some((section) => section.id === 'accordion-custom-composition'));
  console.log('Accordion: standard and composed APIs, controlled/uncontrolled state, multiple expansion, disabled state, refs, accessibility links, mounted content, focus recovery, nested keyboard scope and documentation passed.');
} finally {
  await act(async () => root.unmount());
  await server.close(); dom.window.close();
  for (const [key, descriptor] of originals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else delete globalThis[key];
  }
}

import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { createServer } from 'vite';
import { roundTimeToStep } from '../src/components/time-picker/time-utils.ts';

assert.equal(roundTimeToStep('09:13'), '09:15');
assert.equal(roundTimeToStep('11:59'), '12:00');
assert.equal(roundTimeToStep('23:59'), '00:00');
assert.equal(roundTimeToStep('09:15', 30), '09:30');
for (const invalid of ['', '9:00', '24:00', '12:60', '12:00:00']) assert.throws(() => roundTimeToStep(invalid));
assert.throws(() => roundTimeToStep('12:00', 7));
for (const step of [1, 5, 10, 15, 30]) {
  for (let total = 0; total < 1440; total++) {
    const input = `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
    const output = roundTimeToStep(input, step);
    const [hour, minute] = output.split(':').map(Number);
    const distance = Math.abs(hour * 60 + minute - total);
    assert(minute % step === 0 && hour >= 0 && hour < 24);
    assert(Math.min(distance, 1440 - distance) <= step / 2);
    assert.equal(roundTimeToStep(output, step), output);
  }
}

const dom = new JSDOM('<div id="mount"></div>', { url: 'http://localhost/' });
const observers = [];
class TestResizeObserver {
  constructor(callback) { this.callback = callback; observers.push(this); }
  observe() {}
  disconnect() { this.disconnected = true; }
}
const originals = new Map();
for (const [key, value] of Object.entries({ window: dom.window, document: dom.window.document,
  HTMLElement: dom.window.HTMLElement, ResizeObserver: TestResizeObserver, IS_REACT_ACT_ENVIRONMENT: true })) {
  originals.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
  Object.defineProperty(globalThis, key, { configurable: true, writable: true, value });
}
const server = await createServer({ root: fileURLToPath(new URL('../', import.meta.url)),
  server: { middlewareMode: true, watch: null, hmr: false }, appType: 'custom' });
const { act, createElement: h, createRef } = await import('react');
const { createRoot } = await import('react-dom/client');
const root = createRoot(document.getElementById('mount'));
try {
  const { TimePicker } = await server.ssrLoadModule('/src/components/time-picker/TimePicker.tsx');
  const changes = [];
  const ref = createRef();
  const render = (props = {}) => act(() => root.render(h(TimePicker, { ref, onChange: v => changes.push(v), ...props })));
  const wheels = () => [...document.querySelectorAll('[role="listbox"]')];
  const selected = () => [...document.querySelectorAll('[aria-selected="true"]')].map(el => el.textContent);
  const press = (column, key) => act(() => wheels()[column].dispatchEvent(new dom.window.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })));
  await render();
  assert.equal(ref.current.getAttribute('role'), 'group');
  assert.deepEqual(selected(), ['오전', '12', '00']);
  assert.equal(changes.length, 0, 'mounting does not select a time');
  await act(() => wheels()[2].dispatchEvent(new dom.window.Event('scroll')));
  assert.equal(changes.length, 0, 'unchanged programmatic scrolling does not select a time');
  await act(() => wheels()[2].firstElementChild.click());
  assert.deepEqual(changes, ['00:00'], 'clicking the current option explicitly selects midnight');
  await press(2, 'Home');
  assert.deepEqual(changes, ['00:00', '00:00'], 'keyboard selection also publishes the current time');
  await press(0, 'End');
  assert.equal(changes.at(-1), '12:00', 'noon uses hour 12');
  await press(0, 'Home');
  assert.equal(changes.at(-1), '00:00', 'midnight uses hour 00');
  await press(1, 'ArrowDown');
  await press(2, 'PageDown');
  assert.equal(changes.at(-1), '01:25');
  await act(() => wheels()[2].querySelector('[role="option"]').click());
  assert.equal(changes.at(-1), '01:00', 'click selects an option');
  await act(async () => {
    wheels()[2].scrollTop = 132;
    wheels()[2].dispatchEvent(new dom.window.Event('scroll'));
    await new Promise(resolve => setTimeout(resolve, 150));
  });
  assert.equal(changes.at(-1), '01:15', 'settled scrolling commits the centered minute');

  await render({ value: '14:30' });
  await press(2, 'End');
  assert.equal(changes.at(-1), '14:55');
  assert.deepEqual(selected(), ['오후', '2', '30'], 'controlled parent can reject changes');
  assert.equal(wheels()[2].scrollTop, 264, 'rejected selection restores scroll position');
  await render({ value: '14:55', minuteStep: 30 });
  assert.deepEqual(selected(), ['오후', '3', '00'], 'step changes round across the hour');
  assert.equal(wheels()[2].children.length, 2);
  const count = changes.length;
  for (const state of ['disabled', 'readOnly']) {
    await render({ value: '14:30', [state]: true });
    await press(0, 'Home'); await press(1, 'End'); await press(2, 'Home');
    await act(() => wheels()[2].firstElementChild.click());
    assert.equal(changes.length, count, `${state} blocks changes`);
    assert(wheels().every(el => el.tabIndex === (state === 'disabled' ? -1 : 0)));
  }
  await render({ value: '18:45', id: 'evening', 'aria-label': '저녁 상담' });
  assert.equal(ref.current.id, 'evening');
  assert.equal(ref.current.getAttribute('aria-label'), '저녁 상담');
  await act(() => {
    for (const wheel of wheels()) wheel.scrollTop = 0;
    for (const observer of observers.filter(o => !o.disconnected)) observer.callback();
  });
  assert.deepEqual(wheels().map(el => el.scrollTop), [44, 264, 396], 'opening/resizing a panel restores all selected rows');
  for (const wheel of wheels()) assert(document.getElementById(wheel.getAttribute('aria-activedescendant')));

  const { getPage, searchGroups, pages } = await server.ssrLoadModule('/src/docs/registry.ts');
  const doc = getPage('time-picker');
  assert.equal(doc.status, 'ready');
  const sections = [...doc.sections.overview, ...doc.sections.api];
  assert.equal(new Set(sections.map(s => s.id)).size, sections.length);
  assert(searchGroups('시간').some(g => g.pages.some(p => p.slug === doc.slug)));
  assert.equal(pages.filter(p => p.slug === doc.slug).length, 1);
  assert.equal(pages[pages.indexOf(doc) - 1].slug, 'date-picker');
  console.log('TimePicker: 7,200 rounding cases, keyboard/click/scroll, controlled values, states, panel alignment and documentation registration passed.');
} finally {
  await act(() => root.unmount());
  assert(observers.every(o => o.disconnected));
  await server.close(); dom.window.close();
  for (const [key, descriptor] of originals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else delete globalThis[key];
  }
}

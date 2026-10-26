import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { createServer } from 'vite';

const dom = new JSDOM('<button id="trigger">열기</button><button id="fallback">목록</button><div id="scroll"></div><div id="mount"></div>', { url: 'http://localhost/' });
const originals = new Map();
for (const [key, value] of Object.entries({ window: dom.window, document: dom.window.document,
  HTMLElement: dom.window.HTMLElement, getComputedStyle: dom.window.getComputedStyle,
  IS_REACT_ACT_ENVIRONMENT: true })) {
  originals.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
  Object.defineProperty(globalThis, key, { configurable: true, writable: true, value });
}
// jsdom has no top layer. Real modal inertness and stacking are checked in browser.
const dialogs = [];
dom.window.HTMLElement.prototype.getAnimations = () => [];
dom.window.HTMLDialogElement.prototype.showModal = function () {
  this.setAttribute('open', ''); dialogs.push(this);
};
dom.window.HTMLDialogElement.prototype.close = function () {
  this.removeAttribute('open');
  const index = dialogs.indexOf(this);
  if (index !== -1) dialogs.splice(index, 1);
};
const server = await createServer({ root: fileURLToPath(new URL('../', import.meta.url)),
  server: { middlewareMode: true, watch: null, hmr: false }, appType: 'custom' });
const { act, createElement: h, createRef } = await import('react');
const { createRoot } = await import('react-dom/client');
const root = createRoot(document.getElementById('mount'));
const trigger = document.getElementById('trigger');
const fallback = document.getElementById('fallback');
const scroller = document.getElementById('scroll');
const key = (element, value, options = {}) => act(async () => element.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: value, bubbles: true, cancelable: true, ...options })));
const pointer = (element, type, button = 0) => act(async () => element.dispatchEvent(new dom.window.MouseEvent(type, { bubbles: true, cancelable: true, button })));
try {
  const { Panel } = await server.ssrLoadModule('/src/components/panel/Panel.tsx');
  const { PanelOverlay } = await server.ssrLoadModule('/src/components/panel-overlay/PanelOverlay.tsx');
  const { Dialog } = await server.ssrLoadModule('/src/components/dialog/Dialog.tsx');
  const { BottomSheet } = await server.ssrLoadModule('/src/components/bottom-sheet/BottomSheet.tsx');
  const panelRef = createRef();
  const headerRef = createRef();
  let submissions = 0;
  await act(async () => root.render(h('form', { onSubmit: event => { event.preventDefault(); submissions++; } },
    h(Panel, { ref: panelRef, header: h(Panel.Header, { ref: headerRef, title: '일정 추가', titleId: 'task-title', subtitle: '예식장', headingLevel: 3 }),
      footer: h('button', { type: 'submit' }, '저장') }, h('input', { name: 'title', defaultValue: '방문' })))));
  assert.equal(panelRef.current.tagName, 'DIV');
  assert.equal(headerRef.current.tagName, 'HEADER');
  assert.equal(document.getElementById('task-title').tagName, 'H3');
  await act(async () => document.querySelector('button[type="submit"]').click());
  assert.equal(submissions, 1, 'footer submits the same form as body inputs');
  await act(async () => root.render(h(Panel, null, '본문')));
  assert.equal(document.querySelector('.bibbidi-panel-header-slot'), null);
  assert.equal(document.querySelector('.bibbidi-panel-footer'), null);
  assert.equal(document.querySelector('[aria-modal]'), null, 'a docked Panel does not become a modal');
  await act(async () => root.render(h(Panel, { header: h(Panel.Header, { heading: h('div', null, h('h2', null, '제목 수정'), h('form', null, h('input'))) }) }, '본문')));
  assert.equal(document.querySelectorAll('.bibbidi-panel-header h2').length, 1);
  assert.equal(document.querySelector('.bibbidi-panel-header h2 form'), null, 'full heading slots do not nest a form inside a heading');

  let closeRequests = 0;
  let entered = 0;
  let exited = 0;
  const inputRef = createRef();
  const returnRef = { current: trigger };
  const fallbackRef = { current: fallback };
  const render = (props = {}, extra = null) => act(async () => root.render(h(PanelOverlay, {
    open: true, onClose: () => closeRequests++, 'aria-label': '일정 추가',
    initialFocusRef: inputRef, returnFocusRef: returnRef, fallbackFocusRef: fallbackRef,
    scrollContainer: scroller, onEntered: () => entered++, onExited: () => exited++, ...props,
  }, h(Panel, { header: h(Panel.Header, { title: '일정 추가' }), footer: h('button', { id: 'last' }, '저장') },
    h('button', { id: 'first' }, '첫 버튼'), h('input', { id: 'draft', ref: inputRef, defaultValue: '방문' })), extra)));
  const overlay = () => document.querySelector('.bibbidi-panel-overlay');
  document.body.style.overflow = 'auto'; scroller.style.overflow = 'scroll'; trigger.focus();
  await render();
  assert(overlay().open);
  assert.equal(document.activeElement, inputRef.current, 'initial focus wins over the first control');
  assert.equal(document.body.style.overflow, 'hidden');
  assert.equal(scroller.style.overflow, 'hidden');
  assert.equal(entered, 1);
  const first = document.getElementById('first');
  const last = document.getElementById('last');
  last.focus(); await key(last, 'Tab'); assert.equal(document.activeElement, first);
  first.focus(); await key(first, 'Tab', { shiftKey: true }); assert.equal(document.activeElement, last);
  await key(inputRef.current, 'Escape', { isComposing: true }); assert.equal(closeRequests, 0);
  await key(inputRef.current, 'Escape'); assert.equal(closeRequests, 1);
  assert(overlay().open, 'close requests cannot change a controlled open value');
  await pointer(overlay(), 'pointerdown'); await pointer(overlay(), 'pointerup'); assert.equal(closeRequests, 2);
  await pointer(overlay(), 'pointerdown', 2); await pointer(overlay(), 'pointerup', 2); assert.equal(closeRequests, 2, 'context-click does not dismiss');
  await pointer(inputRef.current, 'pointerdown'); await pointer(overlay(), 'pointerup'); assert.equal(closeRequests, 2, 'dragging out of content does not dismiss');
  await pointer(overlay(), 'pointerdown'); await pointer(overlay(), 'pointercancel'); await pointer(overlay(), 'pointerup'); assert.equal(closeRequests, 2);

  const draft = inputRef.current; draft.value = '작성 중인 값';
  await render({ placement: 'fullscreen', closeOnEscape: false, closeOnDimmerClick: false });
  assert.equal(inputRef.current, draft, 'placement changes preserve the input DOM');
  assert.equal(inputRef.current.value, '작성 중인 값');
  await key(draft, 'Escape'); await pointer(overlay(), 'pointerdown'); await pointer(overlay(), 'pointerup');
  await act(async () => overlay().dispatchEvent(new dom.window.Event('cancel', { bubbles: true, cancelable: true })));
  assert.equal(closeRequests, 2, 'blocked dismissal respects both Escape and native cancel');
  await render({ placement: 'fullscreen' });
  await pointer(overlay(), 'pointerdown'); await pointer(overlay(), 'pointerup'); assert.equal(closeRequests, 2, 'fullscreen has no dimmer target');
  await render({ onKeyDown: event => event.preventDefault(), onPointerDown: event => event.preventDefault() });
  await key(draft, 'Escape'); await pointer(overlay(), 'pointerdown'); await pointer(overlay(), 'pointerup'); assert.equal(closeRequests, 2, 'consumer event cancellation is respected');

  let childCloses = 0;
  await render({}, h(Dialog, { open: true, title: h(Dialog.Title, null, '작성 취소'), actions: h('button', { id: 'child' }, '계속'), onClose: () => childCloses++ }));
  const child = document.querySelector('.bibbidi-dialog');
  await key(document.getElementById('child'), 'Escape');
  assert.equal(closeRequests, 2, 'portaled child keys do not dismiss the parent');
  await act(async () => child.dispatchEvent(new dom.window.Event('cancel', { bubbles: true, cancelable: true })));
  assert.equal(childCloses, 2, "keyboard Escape and native cancel each request a child close");
  assert.equal(closeRequests, 2, 'portaled child cancel does not dismiss the parent');
  await render();

  // A closing child sheet must not release the parent's lock.
  await render({}, h(BottomSheet, { open: true, onClose: () => {}, header: h(BottomSheet.Header, null, '날짜') }, '날짜 선택'));
  await render({}, h(BottomSheet, { open: false, onClose: () => {}, header: h(BottomSheet.Header, null, '날짜') }, '날짜 선택'));
  assert.equal(document.body.style.overflow, 'hidden');
  await render();

  // Wait for the animation before closing/releasing/restoring focus.
  let finish;
  const animation = new Promise(resolve => { finish = resolve; });
  let finishDimmer;
  const dimmerAnimation = new Promise(resolve => { finishDimmer = resolve; });
  overlay().getAnimations = () => [{ finished: dimmerAnimation }];
  document.querySelector('.bibbidi-panel-overlay-surface').style.transform = 'matrix(1, 0, 0, 1, 70, 0)';
  document.querySelector('.bibbidi-panel-overlay-surface').getAnimations = () => [{ finished: animation }];
  await render({ open: false });
  assert(overlay().open, 'the modal stays active during its exit animation');
  assert.equal(document.body.style.overflow, 'hidden');
  assert.equal(document.querySelector('.bibbidi-panel-overlay-surface').style.getPropertyValue('--panel-overlay-exit-transform'), 'matrix(1, 0, 0, 1, 70, 0)', 'interrupted entry exits from its current position');
  await act(async () => { finish(); await animation; });
  assert(overlay().open, 'the dimmer must finish before the modal releases its lock');
  await act(async () => { finishDimmer(); await dimmerAnimation; });
  assert(!overlay().open);
  assert.equal(exited, 1);
  assert.equal(document.body.style.overflow, 'auto');
  assert.equal(scroller.style.overflow, 'scroll');
  assert.equal(document.activeElement, trigger);

  // Reopening cancels an in-flight exit callback.
  await render();
  let finishStale;
  const staleAnimation = new Promise(resolve => { finishStale = resolve; });
  document.querySelector('.bibbidi-panel-overlay-surface').getAnimations = () => [{ finished: staleAnimation }];
  await render({ open: false }); await render({ open: true });
  await act(async () => { finishStale(); await staleAnimation; });
  assert(overlay().open);
  assert.equal(document.body.style.overflow, 'hidden');
  assert.equal(exited, 1);

  // Removed triggers use a live fallback, including immediate unmount.
  trigger.remove();
  await act(async () => root.render(null));
  assert.equal(document.activeElement, fallback);
  assert.equal(document.body.style.overflow, 'auto');
  assert.equal(scroller.style.overflow, 'scroll');
  assert.equal(dialogs.length, 0);
  await act(async () => root.render(h(PanelOverlay, { open: true, 'aria-label': '읽기 전용', onClose: () => {} }, '조작 요소 없는 내용')));
  assert.equal(document.activeElement, overlay(), 'empty modal gets a focus fallback');
  await act(async () => root.render(null));

  document.body.append(trigger);
  trigger.focus();
  await render({ restoreFocus: false });
  fallback.focus();
  await act(async () => root.render(null));
  assert.equal(document.activeElement, fallback, 'screen-managed focus is not overwritten on unmount');

  trigger.disabled = true;
  await render();
  await render({ open: false });
  assert.equal(document.activeElement, fallback, 'disabled return targets use the fallback');
  trigger.disabled = false;
  await act(async () => root.render(null));

  // Visual viewport changes keep the modal inside the space above a keyboard.
  const viewport = new dom.window.EventTarget();
  viewport.height = 480; viewport.offsetTop = 12;
  Object.defineProperty(window, 'visualViewport', { configurable: true, value: viewport });
  await render();
  assert.equal(overlay().style.getPropertyValue('--panel-overlay-viewport-height'), '480px');
  viewport.height = 320; viewport.offsetTop = 24;
  await act(async () => viewport.dispatchEvent(new dom.window.Event('resize')));
  assert.equal(overlay().style.getPropertyValue('--panel-overlay-viewport-height'), '320px');
  assert.equal(overlay().style.getPropertyValue('--panel-overlay-viewport-top'), '24px');
  await act(async () => root.render(null));
  viewport.height = 200;
  await act(async () => viewport.dispatchEvent(new dom.window.Event('resize')));
  assert.equal(document.body.style.overflow, 'auto');

  await act(async () => root.render(h(PanelOverlay, { open: true, 'aria-label': '작성', onClose: () => {} },
    h(Dialog, { open: true, onClose: () => {}, title: h(Dialog.Title, null, '취소 확인'), actions: h('button', { id: 'nested-initial' }, '계속 작성') }))));
  assert.equal(dialogs.at(-1), document.querySelector('.bibbidi-dialog'), 'an initially open child enters the top layer after its parent');
  assert.equal(document.activeElement.id, 'nested-initial', 'parent initialization does not steal the child modal focus');
  await act(async () => root.render(null));

  const { getPage, searchGroups, pages } = await server.ssrLoadModule('/src/docs/registry.ts');
  for (const slug of ['panel', 'panel-overlay']) {
    const doc = getPage(slug);
    assert.equal(doc.status, 'ready');
    const sections = [...doc.sections.overview, ...doc.sections.api];
    assert.equal(new Set(sections.map(section => section.id)).size, sections.length);
    assert.equal(pages.filter(page => page.slug === slug).length, 1);
    assert(searchGroups('패널').some(group => group.pages.some(page => page.slug === slug)));
  }
  assert.equal(pages[pages.indexOf(getPage('panel')) + 1].slug, 'panel-overlay');
  console.log('Panel: form submission, optional slots and refs passed.');
  console.log('PanelOverlay: controlled dismissal, focus loop/restoration, placement continuity, nested layers, scroll ownership, exit/reopen lifecycle and documentation registration passed.');
} finally {
  await act(async () => root.unmount());
  await server.close(); dom.window.close();
  for (const [key, descriptor] of originals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else delete globalThis[key];
  }
}

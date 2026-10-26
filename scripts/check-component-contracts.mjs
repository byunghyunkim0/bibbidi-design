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
// jsdom has no top layer. Model the native Popover lifecycle, then test native fallback separately.
const originalMatches = HTMLElement.prototype.matches;
HTMLElement.prototype.matches = function (selector) {
  return selector === ':popover-open' ? this.hasAttribute('data-test-open') : originalMatches.call(this, selector);
};
HTMLElement.prototype.showPopover = function () { this.setAttribute('data-test-open', ''); };
HTMLElement.prototype.hidePopover = function () { this.removeAttribute('data-test-open'); };

const server = await createServer({ root: fileURLToPath(new URL('../', import.meta.url)),
  server: { middlewareMode: true, watch: null, hmr: false }, appType: 'custom' });
const { act, createElement: h, createRef, useState } = await import('react');
const { createRoot } = await import('react-dom/client');
const root = createRoot(document.getElementById('mount'));
const render = (element) => act(async () => root.render(element));
const click = (element) => act(async () => element.click());
const key = (element, value) => act(async () => element.dispatchEvent(new dom.window.KeyboardEvent('keydown', {
  key: value, bubbles: true, cancelable: true,
})));
const option = (value) => [...document.querySelectorAll('.bibbidi-select-list [role="option"]')]
  .find((element) => element.textContent.trim() === value);
const options = [{ value: 'prev', label: '예정' }, { value: 'done', label: '완료' }, { value: 'blocked', label: '선택 불가', disabled: true }];
try {
  const { Select } = await server.ssrLoadModule('/src/components/select/index.ts');
  const { ListRow } = await server.ssrLoadModule('/src/components/list-row/index.ts');
  const { TextField } = await server.ssrLoadModule('/src/components/text-field/index.ts');
  const ref = createRef();
  const changes = [];
  let rejectSave;
  let confirmSave;
  function SavingField() {
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState('prev');
    const [pending, setPending] = useState(false);
    const [error, setError] = useState();
    rejectSave = () => { setPending(false); setError('저장 실패'); };
    confirmSave = () => { setPending(false); setValue('done'); setOpen(false); setError(undefined); };
    return h('section', { role: 'dialog', 'aria-label': '상세' }, h(Select, {
      label: '상태 변경', listLabel: '상태 선택', labelHidden: true, variant: 'inline', ref,
      options, value, open, onOpenChange: setOpen, closeOnSelect: false, loading: pending, error,
      onChange: (next) => { changes.push(next); setPending(true); setError(undefined); },
    }));
  }
  await render(h(SavingField));
  let trigger = document.querySelector('[role="combobox"]');
  assert(document.querySelector('.bibbidi-select-label').hasAttribute('data-hidden'));
  assert.equal(document.querySelector('.bibbidi-select').dataset.variant, 'inline');
  await act(async () => ref.current.focus());
  assert.equal(document.activeElement, trigger);
  await key(trigger, 'ArrowDown');
  let list = document.querySelector('[role="listbox"]');
  assert.equal(list.closest('[role="dialog"]').getAttribute('aria-label'), '상세', 'list stays inside its modal');
  assert(list.matches(':popover-open'));
  assert.equal(list.getAttribute('aria-label'), '상태 선택');
  await key(trigger, 'End');
  assert.equal(trigger.getAttribute('aria-activedescendant'), option('완료').id, 'keyboard skips disabled options');
  await key(trigger, 'Enter');
  assert.deepEqual(changes, ['done']);
  assert.equal(trigger.getAttribute('aria-busy'), 'true');
  assert.equal(list.getAttribute('aria-busy'), 'true');
  const active = trigger.getAttribute('aria-activedescendant');
  await act(async () => option('예정').dispatchEvent(new dom.window.MouseEvent('pointermove', { bubbles: true })));
  await key(trigger, 'Home');
  await key(trigger, 'Enter');
  await click(option('완료'));
  assert.deepEqual(changes, ['done'], 'loading blocks pointer and keyboard duplicate changes');
  assert.equal(trigger.getAttribute('aria-activedescendant'), active, 'loading preserves the active option');
  assert.equal(document.activeElement, trigger);
  await act(async () => rejectSave());
  assert.equal(document.querySelector('select').value, 'prev', 'failed save preserves the committed value');
  assert.equal(document.querySelector('[role="alert"]').textContent, '저장 실패');
  await key(trigger, 'Enter');
  assert.deepEqual(changes, ['done', 'done'], 'same uncommitted option can be retried');
  await act(async () => confirmSave());
  assert.equal(document.querySelector('select').value, 'done');
  assert.equal(document.querySelector('[role="listbox"]'), null);
  await click(trigger);
  await click(option('완료'));
  assert.deepEqual(changes, ['done', 'done'], 'reselecting the committed value emits no change');
  assert.equal(document.querySelector('[role="listbox"]'), null);
  await key(trigger, 'ArrowDown');
  await key(trigger, 'Escape');
  assert(document.querySelector('[role="dialog"]'), 'Escape closes Select, leaving the parent modal intact');
  assert.equal(document.querySelector('[role="listbox"]'), null);

  await render(h('form', { key: 'form' }, h(Select, { label: '상태', options, name: 'status', defaultValue: 'prev' })));
  trigger = document.querySelector('[role="combobox"]');
  await click(trigger);
  await click(option('완료'));
  assert.equal(document.querySelector('[role="listbox"]'), null, 'single selection closes by default');
  assert.equal(new dom.window.FormData(document.querySelector('form')).get('status'), 'done');
  await act(async () => document.querySelector('form').reset());
  assert.equal(document.querySelector('select').value, 'prev');

  await render(h('form', { key: 'multiple' }, h(Select, { label: '상태', options, multiple: true, name: 'status', defaultValue: ['prev'] })));
  await click(document.querySelector('[role="combobox"]'));
  await click(option('완료'));
  assert(document.querySelector('[role="listbox"]'), 'multiple selection stays open');
  assert.deepEqual(new dom.window.FormData(document.querySelector('form')).getAll('status'), ['prev', 'done']);

  await render(null);
  const show = HTMLElement.prototype.showPopover;
  const hide = HTMLElement.prototype.hidePopover;
  HTMLElement.prototype.showPopover = undefined;
  HTMLElement.prototype.hidePopover = undefined;
  const fallbackChanges = [];
  await render(h(Select, { key: 'fallback', label: '상태', options, defaultValue: 'prev', ref,
    required: true, error: '값을 확인하세요', onChange: (value) => fallbackChanges.push(value) }));
  const fallback = document.querySelector('[role="combobox"]') ?? document.querySelector('select');
  assert.equal(fallback.tagName, 'SELECT');
  assert.equal(fallback.getAttribute('aria-hidden'), null);
  await act(async () => ref.current.focus());
  assert.equal(document.activeElement, fallback);
  await act(async () => { fallback.value = 'done'; fallback.dispatchEvent(new dom.window.Event('change', { bubbles: true })); });
  assert.deepEqual(fallbackChanges, ['done']);
  assert.equal(fallback.getAttribute('aria-invalid'), 'true');
  await render(h(Select, { key: 'fallback', label: '상태', options, value: 'done', loading: true }));
  assert(document.querySelector('select').disabled);
  await render(null);
  HTMLElement.prototype.showPopover = show;
  HTMLElement.prototype.hidePopover = hide;

  let invoked = 0;
  await render(h('dl', null, h(ListRow.Description, { term: '상태', border: 'none', description:
    h('button', { onClick: () => invoked++ }, '상태 변경') })));
  const row = document.querySelector('dl').firstElementChild;
  assert.deepEqual([...row.children].map((element) => element.tagName), ['DT', 'DD']);
  assert.equal(row.dataset.border, 'none');
  await click(row.querySelector('button'));
  assert.equal(invoked, 1);

  await render(h(TextField, { label: '제목', labelHidden: true, labelOption: 'sustain', value: '유지되는 값', onChange() {}, required: true, hasError: true, help: '확인하세요' }));
  assert(document.querySelector('label').hasAttribute('data-hidden'), 'labelHidden overrides labelOption even with a value');
  assert.equal(document.querySelector('input').required, true);
  assert.equal(document.querySelector('input').getAttribute('aria-invalid'), 'true');
  assert.equal(document.querySelector('input').getAttribute('labelhidden'), null);
  await render(h(TextField, { label: '제목', labelOption: 'sustain', defaultValue: '' }));
  assert(!document.querySelector('label').hasAttribute('data-hidden'));
  await render(h('div', null, h('p', { id: 'hint' }, '외부 설명'), h(TextField.Button, {
    label: '날짜', value: '10월 26일', labelHidden: true, required: true, hasError: true,
    help: '날짜를 확인하세요', 'aria-describedby': 'hint',
  })));
  const button = document.querySelector('button');
  const description = button.getAttribute('aria-describedby').split(' ').map((id) => document.getElementById(id).textContent).join(' ');
  assert.equal(description, '필수 항목입니다. 외부 설명 날짜를 확인하세요');
  assert(document.querySelector('label').hasAttribute('data-hidden'));
  assert(!button.hasAttribute('required'));
  assert(!button.hasAttribute('aria-required'));
  assert(!button.hasAttribute('aria-invalid'));
  assert.equal(button.getAttribute('aria-labelledby').split(' ').map((id) => document.getElementById(id).textContent.replace(' *', '')).join(' '), '날짜 10월 26일');
  console.log('Component contracts passed: Select save/retry/loading, keyboard, modal containment, reset/FormData, native fallback, description semantics, TextField hidden labels and required/help descriptions.');
} finally {
  await act(async () => root.unmount());
  await server.close();
  dom.window.close();
  for (const [key, descriptor] of originals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else delete globalThis[key];
  }
}

import { useState } from 'react';
import { TimePicker, roundTimeToStep } from '../../../../components/time-picker';
import type { TimePickerMinuteStep } from '../../../../components/time-picker';
import { Preview } from '../../../components/Preview';

export const minuteSteps: TimePickerMinuteStep[] = [1, 5, 10, 15, 30];

export function Playground() {
  const [value, setValue] = useState('14:30');
  const [step, setStep] = useState<TimePickerMinuteStep>(5);
  const [state, setState] = useState('enabled');
  return <div className="time-picker-doc">
    <Preview title="TimePicker" caption="휠을 스크롤하거나 숫자를 눌러 시간을 골라보세요">
      <div className="time-picker-doc-playground">
        <span className="time-picker-doc-label">상담 시간</span>
        <TimePicker value={value} onChange={setValue} minuteStep={step} disabled={state === 'disabled'} readOnly={state === 'readonly'} aria-label="상담 시간" />
        <p className="time-picker-doc-value" role="status"><span>선택한 시간 · HH:mm</span><strong>{value}</strong></p>
      </div>
    </Preview>
    <div className="time-picker-doc-controls">
      <label>분 간격<select value={step} onChange={(event) => {
        const next = Number(event.target.value) as TimePickerMinuteStep;
        setStep(next); setValue(roundTimeToStep(value, next));
      }}>{minuteSteps.map((item) => <option key={item} value={item}>{item}분{item === 5 ? ' · 기본' : ''}</option>)}</select></label>
      <label>상태<select value={state} onChange={(event) => setState(event.target.value)}><option value="enabled">기본</option><option value="disabled">비활성화</option><option value="readonly">읽기 전용</option></select></label>
    </div>
    <pre className="time-picker-doc-code"><code>{`const [time, setTime] = useState('14:30');

<TimePicker
  value={time}
  onChange={setTime}
  minuteStep={${step}}${state === 'disabled' ? '\n  disabled' : state === 'readonly' ? '\n  readOnly' : ''}
  aria-label="상담 시간"
/>`}</code></pre>
    <div className="time-picker-doc-cards">
      <article><span className="time-picker-doc-tag">PERIOD</span><h3>오전·오후</h3><p>한국어 읽기 순서에 맞춰 가장 앞에 배치해요.</p></article>
      <article><span className="time-picker-doc-tag">HOUR / MINUTE</span><h3>시와 분</h3><p>시는 12·1…11, 분은 두 자리 숫자로 보여줘요. 각 열의 값은 독립적으로 바뀌어요.</p></article>
      <article><span className="time-picker-doc-tag">SELECTION</span><h3>선택 행</h3><p>골드 계열의 옅은 배경과 진한 글자로 가운데 선택값을 구분해요.</p></article>
    </div>
  </div>;
}

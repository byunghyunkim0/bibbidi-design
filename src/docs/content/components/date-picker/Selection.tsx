import { useState } from 'react';
import { DatePicker } from '../../../../components/date-picker';
import type { DatePickerRange } from '../../../../components/date-picker';
import { exampleToday } from './Playground';

export function Selection() {
  const [range, setRange] = useState<DatePickerRange>({ start: '2026-10-24', end: '2026-10-28' });
  return (
    <div className="date-picker-doc date-picker-doc-stack">
      <p className="date-picker-doc-intro">선택할 날짜의 성격에 맞춰 방식을 정해요. 캘린더를 화면에 펼치는 Inline 방식이며, 선택한 값은 즉시 반영돼요.</p>
      <div className="date-picker-doc-cards">
        <article><span className="date-picker-doc-tag">SINGLE</span><h3>하루 선택</h3><p>방문일이나 예식일처럼 하나의 날짜를 골라요. 다른 날짜를 누르면 선택을 바꿔요.</p><code>value: '2026-10-22'</code></article>
        <article><span className="date-picker-doc-tag">RANGE</span><h3>기간 선택</h3><p>시작일 다음에 종료일을 골라요. 더 이른 날짜를 누르면 시작일을 바꾸고, 완료 후 다시 누르면 새 기간을 시작해요.</p><code>value: {'{ start, end? }'}</code></article>
        <article><span className="date-picker-doc-tag">MULTIPLE</span><h3>여러 날짜 선택</h3><p>모임 후보일처럼 여러 날을 골라요. 같은 날짜를 다시 누르면 해제하고, 날짜는 오름차순으로 받아요.</p><code>value: ['2026-10-22', …]</code></article>
      </div>
      <div>
        <h3 className="date-picker-doc-label">두 달 보기 · 기간을 한눈에</h3>
        <p className="date-picker-doc-intro">numberOfMonths를 2로 설정하면 연속한 두 달을 보여줘요. 좁은 화면에서는 세로로 배치해요. 월 이동은 한 달씩 이뤄져요.</p>
        <div className="date-picker-doc-calendar date-picker-doc-wide"><DatePicker selectionMode="range" numberOfMonths={2} today={exampleToday} value={range} onChange={setRange} aria-label="여행 기간" /></div>
        <p className="date-picker-doc-value" role="status"><span>여행 기간</span><strong>{range.start} → {range.end ?? '종료일 선택'}</strong></p>
        <pre className="date-picker-doc-code"><code>{`const [range, setRange] = useState<DatePickerRange>({
  start: '2026-10-24', end: '2026-10-28',
});

<DatePicker
  selectionMode="range"
  numberOfMonths={2}
  value={range}
  onChange={setRange}
  aria-label="여행 기간"
/>`}</code></pre>
      </div>
      <p className="date-picker-doc-note">value와 onChange를 함께 쓰면 외부에서 상태를 관리해요. 초기값만 필요하면 defaultValue를 사용하세요. 선택 방식을 동적으로 바꿀 때는 방식에 맞는 상태를 전달하거나 key로 컴포넌트를 새로 마운트하세요.</p>
    </div>
  );
}

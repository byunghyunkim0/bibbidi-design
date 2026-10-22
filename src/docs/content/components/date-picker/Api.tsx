const rows = [
  ['selectionMode', "'single' | 'range' | 'multiple'", "'single'", '선택 방식. 값과 콜백 타입이 선택 방식에 따라 달라져요.'],
  ['value', 'string | DatePickerRange | null | string[]', '—', '외부 선택값. single의 빈 값은 빈 문자열, range는 null, multiple은 []로 전달해요.'],
  ['defaultValue', '선택 방식별 value 타입', '—', '내부 상태의 초기값. value와 함께 사용하지 않아요.'],
  ['onChange', '(value) => void', '—', '선택이 바뀔 때 호출해요. single은 string, range는 DatePickerRange, multiple은 string[]을 받아요.'],
  ['today', 'string', '기기의 오늘', '오늘 표시 기준 날짜. 선택값을 지정하는 속성은 아니에요.'],
  ['defaultViewDate', 'string', '선택일 또는 오늘', '처음 보여줄 월의 기준 날짜. Multiple은 가장 이른 선택일, Range는 시작일을 기본으로 해요.'],
  ['minDate / maxDate', 'string', '—', '선택과 탐색 범위. 양끝 날짜를 포함해요.'],
  ['isDateDisabled', '(date: string) => boolean', '—', 'true를 반환한 날짜는 선택할 수 없어요. Range는 선택 불가 날짜를 지나갈 수 없어요.'],
  ['disabled', 'boolean', 'false', '모든 선택과 탐색을 막고 Tab 순서에서 제외해요.'],
  ['readOnly', 'boolean', 'false', '선택값은 바꿀 수 없고 달력 탐색은 가능해요.'],
  ['numberOfMonths', '1 | 2', '1', '한 번에 보여주는 달 수. 두 달은 좁은 화면에서 세로로 배치해요.'],
  ['weekStartsOn', '0 | 1', '0', '0은 일요일, 1은 월요일부터 한 주를 시작해요.'],
  ['yearRange', '{ start: number; end: number }', '오늘 기준 ±100년', '탐색할 연도 범위. minDate·maxDate와 겹치는 범위가 적용돼요.'],
];

export function Api() {
  return (
    <div className="date-picker-doc">
      <p className="date-picker-doc-intro">루트는 div, 날짜는 버튼 기반 ARIA gridcell로 렌더링해요. className, style, ref, aria-label, aria-labelledby 등 표준 div 속성은 루트로 전달돼요. role과 내부 초점 이동은 컴포넌트가 관리해요.</p>
      <pre className="date-picker-doc-code"><code>{`import { useState } from 'react';
import { DatePicker } from './components/date-picker';
import type { DatePickerProps, DatePickerRange } from './components/date-picker';

function VisitDate() {
  const [value, setValue] = useState('');
  return <DatePicker value={value} onChange={setValue} aria-label="방문일" />;
}

// 선택 방식별 값
// single:   '2026-10-22'
// range:    { start: '2026-10-22', end?: '2026-10-25' }
// multiple: ['2026-10-22', '2026-10-25']`}</code></pre>
      <div className="date-picker-doc-table-wrap" tabIndex={0} role="region" aria-label="DatePicker 속성 표">
        <table className="date-picker-doc-table">
          <thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
          <tbody>{rows.map(([name, type, defaultValue, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{defaultValue}</code></td><td>{description}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="date-picker-doc-note">날짜 속성에는 유효한 YYYY-MM-DD 값을 사용하세요. yearRange는 1~9999 안에서 start ≤ end, minDate ≤ maxDate여야 하며 탐색 범위가 겹쳐야 해요. 선택값도 이 범위에 맞춰 관리하세요. defaultValue와 defaultViewDate는 처음에만 적용돼요. 주간·연속 스크롤 보기와 Popover·Sheet는 이 API에 포함하지 않아요.</p>
    </div>
  );
}

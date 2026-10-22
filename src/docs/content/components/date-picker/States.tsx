import { DatePicker } from '../../../../components/date-picker';
import { exampleToday } from './Playground';

export function States() {
  return (
    <div className="date-picker-doc date-picker-doc-stack">
      <p className="date-picker-doc-intro">오늘은 옅은 배경, 선택한 날짜는 골드 배경으로 구분해요. 기간의 시작과 끝 사이에는 연결된 배경이 표시돼요. 이전·다음 달의 자리는 날짜 없이 비워 둬요.</p>
      <div className="date-picker-doc-examples">
        <div>
          <h3 className="date-picker-doc-label">선택할 수 없는 날짜 · Disabled</h3>
          <p className="date-picker-doc-intro">10월 22~31일 중 일요일을 제외하고 선택할 수 있어요. 제한된 날짜는 흐리게 표시해요.</p>
          <div className="date-picker-doc-calendar"><DatePicker today={exampleToday} minDate="2026-10-22" maxDate="2026-10-31" isDateDisabled={(date) => new Date(`${date}T00:00:00Z`).getUTCDay() === 0} aria-label="방문 가능일" /></div>
        </div>
        <div>
          <h3 className="date-picker-doc-label">확정한 날짜 · Read Only</h3>
          <p className="date-picker-doc-intro">값의 배경을 남기고 톤을 낮춰요. 날짜를 확인하고 다른 달로 이동할 수 있지만 선택은 바뀌지 않아요.</p>
          <div className="date-picker-doc-calendar"><DatePicker today={exampleToday} defaultValue="2026-10-24" readOnly aria-label="확정한 예식일" /></div>
        </div>
      </div>
      <pre className="date-picker-doc-code"><code>{`<DatePicker
  minDate="2026-10-22"
  maxDate="2026-10-31"
  isDateDisabled={(date) =>
    new Date(date + 'T00:00:00Z').getUTCDay() === 0
  }
  aria-label="방문 가능일"
/>

<DatePicker defaultValue="2026-10-24" readOnly />`}</code></pre>
      <p className="date-picker-doc-note">minDate와 maxDate는 양끝 날짜를 포함해요. 기간 선택 시 선택 불가 날짜가 사이에 있으면 종료일로 확정할 수 없어요. 달력 전체를 비활성화하려면 disabled를 사용하세요.</p>
    </div>
  );
}

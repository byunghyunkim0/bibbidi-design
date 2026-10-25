import { TimePicker } from '../../../../components/time-picker';

const steps = [
  ['1', '세밀한 시간', '알림처럼 분 단위의 정확한 시각이 필요할 때 사용해요.', '00 · 01 · 02 … 59'],
  ['5', '일반적인 약속', '상담이나 방문 시간을 고를 때 기본으로 사용해요.', '00 · 05 · 10 … 55'],
  ['10', '여유 있는 일정', '촘촘한 분 선택이 필요하지 않을 때 사용해요.', '00 · 10 · 20 … 50'],
  ['15', '15분 예약', '예약 단위가 15분인 서비스에 맞춰요.', '00 · 15 · 30 · 45'],
  ['30', '30분 예약', '정각과 30분 중에서 빠르게 선택해요.', '00 · 30'],
];

export function MinuteStep() {
  return <div className="time-picker-doc time-picker-doc-stack">
    <p className="time-picker-doc-intro">서비스에서 실제로 예약하는 단위에 맞춰 선택지를 줄여요. 간격을 바꿀 때는 외부 선택값도 함께 갱신하세요.</p>
    <div className="time-picker-doc-table-wrap" tabIndex={0} role="region" aria-label="분 간격별 사용 기준">
      <table className="time-picker-doc-table"><thead><tr><th scope="col">간격</th><th scope="col">사용 기준</th><th scope="col">선택 가능한 분</th></tr></thead><tbody>{steps.map(([step, title, text, values]) => <tr key={step}><th scope="row">{step}분{step === '5' ? ' · 기본' : ''}</th><td><strong>{title}</strong><p>{text}</p></td><td><code>{values}</code></td></tr>)}</tbody></table>
    </div>
    <div className="time-picker-doc-examples">
      <article><h3 className="time-picker-doc-label">5분 간격 · 방문 상담</h3><div className="time-picker-doc-surface"><TimePicker defaultValue="10:15" aria-label="방문 상담 시간" /></div></article>
      <article><h3 className="time-picker-doc-label">30분 간격 · 드레스 피팅</h3><div className="time-picker-doc-surface"><TimePicker defaultValue="14:30" minuteStep={30} aria-label="드레스 피팅 시간" /></div></article>
    </div>
    <pre className="time-picker-doc-code"><code>{`// 현재 시각을 5분 단위로 반올림해 초기값으로 사용해요.
const now = new Date();
const current = String(now.getHours()).padStart(2, '0') + ':'
  + String(now.getMinutes()).padStart(2, '0');

<TimePicker
  defaultValue={roundTimeToStep(current, 5)}
  aria-label="상담 시간"
/>`}</code></pre>
    <p className="time-picker-doc-note">간격에 맞지 않는 입력값은 가까운 시간으로 반올림해 표시해요. 09:13은 5분 간격에서 09:15, 23:59는 00:00이 돼요. 같은 거리에 있으면 이후 시간으로 올려요. 반올림으로 날짜가 바뀌는 경우 날짜 갱신은 서비스에서 처리하세요.</p>
  </div>;
}

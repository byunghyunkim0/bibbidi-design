const rows = [
  ['value', 'string', '—', '외부에서 관리하는 24시간제 HH:mm 선택값. onChange와 함께 사용해요.'],
  ['defaultValue', 'string', "'00:00'", '내부 상태의 초기값. 마운트 시 한 번만 적용해요. value와 함께 사용하지 않아요.'],
  ['onChange', '(value: string) => void', '—', '항목을 누르거나 키보드로 선택하면 같은 값도 HH:mm으로 전달해요. 스크롤은 값이 바뀔 때 전달하고 초기값 반올림이나 속성 변경에는 호출하지 않아요.'],
  ['minuteStep', '1 | 5 | 10 | 15 | 30', '5', '분 선택 간격. 입력값은 가까운 간격으로 반올림해 표시해요.'],
  ['disabled', 'boolean', 'false', '모든 조작을 막고 세 열을 Tab 순서에서 제외해요.'],
  ['readOnly', 'boolean', 'false', '선택은 바꿀 수 없지만 Tab으로 값에 접근할 수 있어요.'],
  ['aria-label / aria-labelledby', 'string', "'시간 선택'", '그룹의 접근성 이름. 화면에 표시한 라벨이 있으면 그 ID를 연결하세요.'],
  ['className / style / ref', '표준 div 속성', '—', '바깥 group 요소에 전달해요. 나머지 표준 div 속성도 사용할 수 있어요.'],
];

export function Api() {
  return <div className="time-picker-doc time-picker-doc-stack">
    <p className="time-picker-doc-intro">루트는 group, 각 휠은 listbox, 항목은 option으로 렌더링해요. 각 열에 초점을 유지하고 aria-activedescendant와 aria-selected로 현재 선택을 전달해요.</p>
    <pre className="time-picker-doc-code"><code>{`import { useState } from 'react';
import { TimePicker, roundTimeToStep } from './components/time-picker';
import type { TimePickerProps, TimePickerMinuteStep } from './components/time-picker';

function ConsultationTime() {
  const [time, setTime] = useState('14:30');
  return (
    <form>
      <span id="consultation-time-label">상담 시간</span>
      <TimePicker value={time} onChange={setTime}
        aria-labelledby="consultation-time-label" />
      <input type="hidden" name="consultationTime" value={time} />
    </form>
  );
}

roundTimeToStep('09:13', 5); // '09:15'
roundTimeToStep('23:59', 5); // '00:00'`}</code></pre>
    <div className="time-picker-doc-table-wrap" tabIndex={0} role="region" aria-label="TimePicker 속성 표"><table className="time-picker-doc-table"><thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead><tbody>{rows.map(([name, type, fallback, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{fallback}</code></td><td>{description}</td></tr>)}</tbody></table></div>
    <div><h3 className="time-picker-doc-label">roundTimeToStep(value, step?)</h3><p className="time-picker-doc-intro">HH:mm 문자열을 받아 간격에 맞는 HH:mm 문자열을 반환해요. step의 기본값은 5이며 TimePickerMinuteStep과 같아요. 잘못된 형식·범위의 시간 또는 지원하지 않는 간격에는 오류가 발생해요.</p></div>
    <p className="time-picker-doc-note">시간은 00:00~23:59의 두 자리 HH:mm 형식으로 전달하세요. minuteStep을 바꿀 때는 roundTimeToStep으로 외부 상태도 갱신해요. 폼 제출은 hidden input 등을 직접 연결하며, disabled일 때 제출에서도 제외하려면 해당 input도 비활성화하세요. 폼 초기화는 외부 상태를 갱신하거나 key를 바꿔 처리해요. 최소·최대 시각, 개별 시간 비활성화, 24시간제 휠은 제공하지 않아요.</p>
  </div>;
}

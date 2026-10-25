import { TimePicker } from '../../../../components/time-picker';

export function Guidelines() {
  return <div className="time-picker-doc time-picker-doc-stack">
    <div className="time-picker-doc-examples">
      <article><h3 className="time-picker-doc-label">비활성화 · Disabled</h3><div className="time-picker-doc-surface"><TimePicker defaultValue="14:30" disabled aria-label="변경할 수 없는 상담 시간" /></div></article>
      <article><h3 className="time-picker-doc-label">읽기 전용 · Read Only</h3><div className="time-picker-doc-surface"><TimePicker defaultValue="14:30" readOnly aria-label="확정한 상담 시간" /></div></article>
    </div>
    <ul className="time-picker-doc-guidelines">
      <li><strong>어떤 시간인지 먼저 알려줘요.</strong><p>상담 시간, 피팅 시작 시간처럼 보이는 라벨을 두고 aria-label 또는 aria-labelledby로 연결해요. 선택값이 없으면 00:00에서 시작하므로, 예약 맥락에 맞는 초기값을 지정하세요.</p></li>
      <li><strong>표시는 12시간제, 데이터는 24시간제로 관리해요.</strong><p>오전 12시는 00:00, 오후 12시는 12:00이에요. 휠은 시작과 끝에서 멈추며, 분을 바꿔도 시가 자동으로 넘어가지 않아요. 소요 시간을 받으려면 별도 입력을 사용하세요.</p></li>
      <li><strong>날짜와 시간은 각자의 입력으로 받아요.</strong><p><a href="#/date-picker">Date Picker</a>로 날짜를, Time Picker로 시각을 선택해요. HH:mm에는 날짜나 시간대가 없으므로 서버에 보낼 때 서비스의 시간대 정책에 맞춰 합치세요. 영업시간이나 예약 가능 여부는 서비스에서 검증해요.</p></li>
      <li><strong>키보드와 터치로 같은 값을 선택해요.</strong><p>Tab으로 오전·오후, 시, 분 열에 차례로 진입해요. 위·아래 방향키는 한 칸, PageUp·PageDown은 다섯 칸, Home·End는 처음·끝으로 이동하며 바로 선택해요. 터치로 위아래로 밀거나 마우스로 스크롤할 수 있고, 보이는 숫자를 눌러도 선택돼요.</p></li>
      <li><strong>읽기 전용과 비활성화를 구분해요.</strong><p>readOnly는 선택을 유지하고 키보드 초점으로 값을 확인할 수 있어요. disabled는 톤을 낮추고 Tab 순서에서도 제외해요. 두 상태 모두 스크롤과 선택 변경을 막아요.</p></li>
    </ul>
    <p className="time-picker-doc-source"><a href="https://seed-design.io/components/time-picker" target="_blank" rel="noreferrer">참고: SEED Design · Time Picker ↗</a><br />휠 구성, 분 간격, 배치 원칙을 참고했어요. Bibbidi의 공통 색상·타이포그래피·모서리 토큰으로 표현하고, 패널은 기존 컴포넌트로 조합해요.</p>
  </div>;
}

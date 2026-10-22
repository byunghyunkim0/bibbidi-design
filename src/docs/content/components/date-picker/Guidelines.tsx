export function Guidelines() {
  return (
    <div className="date-picker-doc">
      <ul className="date-picker-doc-guidelines">
        <li><strong>날짜를 고르는 맥락과 제약을 알려줘요.</strong><p>방문일, 여행 기간처럼 구체적인 라벨을 제공해요. 선택할 수 있는 기간과 휴무일은 달력 근처에 먼저 안내하세요. Range는 종료일까지 고른 뒤 다음 단계로 진행하도록 연결해요.</p></li>
        <li><strong>날짜와 시간을 분리해서 관리해요.</strong><p>날짜는 시간대가 없는 YYYY-MM-DD 문자열이에요. 시간 입력이 필요하면 별도 필드와 조합하고, 서버에 전달할 때 서비스의 시간대 정책에 맞춰 합치세요. 선택값은 폼에 자동 제출되지 않아요.</p></li>
        <li><strong>연·월 제목으로 멀리 있는 날짜를 찾아요.</strong><p>화살표는 한 달씩 이동해요. 제목을 누르면 연도와 월 목록이 열려요. 목록에서 값을 고른 뒤 제목이나 돌아가기 버튼을 누르면 해당 월의 날짜가 보여요. Escape로도 돌아갈 수 있어요.</p></li>
        <li><strong>키보드로 달력을 탐색할 수 있어요.</strong><p>Tab으로 달력의 날짜 한 칸에 진입해요. 좌우 방향키는 하루, 위아래는 일주일씩 이동해요. Home·End는 주의 처음·끝, PageUp·PageDown은 이전·다음 달, Shift와 함께 누르면 이전·다음 해로 이동해요. Enter·Space로 선택해요. 초점 이동은 선택값을 바꾸지 않아요.</p></li>
        <li><strong>선택 불가와 읽기 전용을 구분해요.</strong><p>선택 불가 날짜에도 방향키로 초점을 둘 수 있어 상태를 확인할 수 있어요. readOnly는 기존 값을 유지하며 탐색만 허용해요. disabled는 연·월 이동을 포함한 모든 조작을 막아요. aria-label 또는 aria-labelledby로 달력에 이름을 지정하세요.</p></li>
      </ul>
      <p className="date-picker-doc-source"><a href="https://seed-design.io/components/date-picker" target="_blank" rel="noreferrer">참고: SEED Design · Date Picker ↗</a><br />날짜 선택 방식과 상태 표현을 참고했어요. Bibbidi에서는 공통 토큰을 사용하고, 연·월은 네이티브 선택 목록으로 제공해요. 이 컴포넌트는 한 달·두 달의 Inline 캘린더를 지원해요.</p>
    </div>
  );
}

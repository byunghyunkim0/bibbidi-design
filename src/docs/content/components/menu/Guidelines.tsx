export function Guidelines() {
  return <div className="menu-doc">
    <ul className="menu-doc-guidelines">
      <li><strong>동작을 실행하거나 가벼운 설정을 바꿀 때 사용해요.</strong><p>수정·공유 같은 명령과 즐겨찾기·알림 같은 설정을 모아요. 지역·상품처럼 폼에 저장할 값을 입력한다면 라벨·검증·제출 기능이 있는 Select를 사용하세요.</p></li>
      <li><strong>트리거와 항목의 이름을 명확하게 써요.</strong><p>아이콘 버튼에는 “노트 더보기”처럼 접근성 이름을 지정해요. 일반 항목은 “수정하기”처럼 동작을 표현하고, 체크 항목은 “변경 알림 받기”처럼 켜고 끌 상태를 표현해요. 아이콘과 색상만으로 의미를 전달하지 않아요.</p></li>
      <li><strong>체크와 실행의 닫힘 동작을 구분해요.</strong><p>일반 항목은 실행 후 닫히고 초점이 트리거로 돌아가요. 체크 항목은 연속해서 설정할 수 있도록 열린 채로 유지해요. closeOnSelect로 바꿀 수 있지만 같은 메뉴에서는 일관되게 사용하세요.</p></li>
      <li><strong>키보드로 모든 동작에 접근할 수 있어요.</strong><p>트리거에서 Enter·Space·아래 방향키로 첫 항목에, 위 방향키로 마지막 항목에 진입해요. 위아래 방향키로 이동하고 Home·End로 처음과 끝으로 이동해요. Enter·Space로 실행하고 Escape로 닫아요. Tab·Shift+Tab은 메뉴를 닫고 트리거 다음·이전 요소로 이동해요. 글자를 입력하면 해당 글자로 시작하는 항목을 찾아요.</p></li>
      <li><strong>위험한 동작은 뜻과 결과를 알려요.</strong><p>삭제 같은 항목은 tone="critical"과 명확한 이름을 함께 써요. 되돌리기 어려운 작업은 항목을 누른 뒤 확인 Dialog로 연결하세요. Menu가 확인 절차를 자동으로 만들지는 않아요.</p></li>
    </ul>
    <p className="menu-doc-source"><a href="https://tossmini-docs.toss.im/tds-mobile/components/menu/" target="_blank" rel="noreferrer">참고: Toss Design System · Menu ↗</a><br />트리거·작업·체크 항목과 위치 구성을 참고했어요. Bibbidi의 Ink·Gold 토큰으로 표현하고, 기존 Button·IconButton을 그대로 조합할 수 있도록 구현했어요.</p>
  </div>;
}

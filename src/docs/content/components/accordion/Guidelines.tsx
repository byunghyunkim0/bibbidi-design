export function Guidelines() {
  return <div className="accordion-doc">
    <ul className="accordion-doc-guidelines">
      <li><strong>필요할 때 찾아보는 정보를 묶어요.</strong><p>자주 묻는 질문, 준비 절차의 보충 설명처럼 제목을 훑고 상세 내용을 선택할 때 사용해요. 핵심 가격이나 필수 경고처럼 바로 확인해야 할 내용은 펼침 동작 없이 보여주세요.</p></li>
      <li><strong>두 개 이상의 항목을 같은 기준으로 나눠요.</strong><p>같은 수준의 질문이나 주제로 구성하고, 제목에는 패널의 내용을 요약해요. 한 항목뿐이라면 독립된 접기·펼치기 동작을 검토하세요. 아코디언을 여러 겹 중첩하면 내용을 찾기 어려워져요.</p></li>
      <li><strong>펼침은 정보 확인에 사용해요.</strong><p>항목을 펼쳤다고 선택·동의·완료 상태가 되지는 않아요. 약관 동의나 준비 완료 표시는 별도의 입력 요소를 사용하고, 제목 버튼 안에 다른 버튼·링크·입력을 넣지 마세요.</p></li>
      <li><strong>내용은 페이지와 함께 스크롤해요.</strong><p>패널에 고정 높이와 별도 스크롤을 넣지 않아요. 내용이 길어지면 페이지가 늘어나게 두고, 독립된 긴 설명은 별도 화면으로 연결하세요.</p></li>
      <li><strong>키보드로 제목과 본문을 탐색할 수 있어요.</strong><p>Tab·Shift+Tab으로 제목과 펼친 패널 안의 요소를 이동해요. 제목에서 Enter·Space로 접고 펼치고, 위아래 방향키로 활성 제목 사이를 순환해요. Home·End는 처음·마지막 제목으로 이동해요. 방향키는 펼침 상태를 바꾸지 않아요.</p></li>
      <li><strong>페이지의 제목 계층에 맞춰 연결해요.</strong><p>headingLevel의 기본값은 3이에요. 페이지의 상위 제목에 맞춰 2~6 중 선택하세요. 제목 버튼의 aria-expanded와 aria-controls는 자동 연결돼요. 패널을 접으면 내부 요소가 읽기와 Tab 순서에서 빠져요. 외부 제어로 초점이 있던 패널을 접으면 제목으로 초점을 돌리고, 비활성 제목이라면 다른 활성 제목이나 그룹으로 옮겨요.</p></li>
      <li><strong>동작과 화면별 표현의 책임을 나눠요.</strong><p>표준 Accordion은 공통 외형을 제공해요. 화면별 업무 정보나 배치가 필요하면 AccordionPrimitive를 조합하고, 해당 화면의 컴포넌트와 스타일에서 관리하세요. 기본 요소를 쓰더라도 제목 계층, 읽을 수 있는 버튼 이름, 포커스 표시와 작은 화면의 배치를 확인해야 해요.</p></li>
    </ul>
    <p className="accordion-doc-source"><a href="https://seed-design.io/components/accordion" target="_blank" rel="noreferrer">참고: SEED Design · Accordion ↗</a><br />트리거·패널 구성과 배치·펼침 방식을 참고했어요. 이 문서의 크기, 색상, React API는 Bibbidi 컴포넌트 구현을 기준으로 정의했어요.</p>
  </div>;
}

export function Guidelines() {
  return <div className="layout-doc">
    <ul className="layout-doc-guidelines">
      <li><strong>정보의 순서를 먼저 정해요.</strong><p>모바일의 읽기·탐색 순서와 DOM 순서를 일치시켜요. 데스크톱에서 나란히 보이던 보조 영역을 세로로 옮겨도 제목·선택 상태·완료 행동을 찾을 수 있어야 해요.</p></li>
      <li><strong>화면 크기와 글자 크기를 함께 확인해요.</strong><p>작은 모바일, 태블릿, 넓은 데스크톱과 글자 확대에서 확인해요. 긴 제목·오류 안내·빈 상태도 영역 안에서 줄바꿈될 수 있게 하고, 고정 높이로 본문을 자르지 않아요.</p></li>
      <li><strong>레이아웃은 역할을, 컴포넌트는 동작을 담당해요.</strong><p><a href="#/page-container">Page Container</a>는 너비와 바깥 여백, <a href="#/workspace-layout">Workspace Layout</a>은 탐색·본문·보조 영역 배치를 담당해요. Menu·Bottom Sheet·Top Navigation의 상호작용을 페이지마다 다시 만들지 않고 해당 컴포넌트와 조합해요.</p></li>
      <li><strong>공용 규칙과 화면 구성을 나눠요.</strong><p><a href="#/composition">Composition</a>에서 공용화 판단과 사용처의 책임을 확인해요. 업무 정보와 화면별 배치는 기능에서 조합하고, 함께 바뀌어야 할 외형·기본 동작은 디자인 시스템에서 관리해요.</p></li>
    </ul>
    <p className="layout-doc-source"><a href="https://seed-design.io/foundations/layout" target="_blank" rel="noreferrer">참고: SEED Design · Layout ↗</a><br />목적별 레이아웃, 그리드와 영역 구분을 참고했어요. 너비·여백·컬럼 수·패널 전환 규칙은 Bibbidi의 탐색·관리·가입 화면에 맞춰 정의했어요.</p>
  </div>;
}

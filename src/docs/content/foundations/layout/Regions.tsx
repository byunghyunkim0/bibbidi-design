export function Regions() {
  return <div className="layout-doc layout-doc-stack">
    <p className="layout-doc-intro">Header는 서비스 전체의 이동, Main은 현재 화면의 작업, Aside는 선택한 대상의 보조 작업을 담당해요. Side Navigation은 화면 내부의 카테고리 탐색에 사용해요.</p>
    <div className="layout-doc-regions" role="img" aria-label="상단 Header, 왼쪽 Side Navigation, 가운데 Main Content, 오른쪽 Aside가 있는 화면 영역 구조"><div className="layout-doc-region-header">Header · 서비스 탐색</div><div className="layout-doc-region-side">Side Navigation<br />카테고리</div><div className="layout-doc-region-main">Main Content<br />목록 · 달력 · 입력</div><div className="layout-doc-region-aside">Aside<br />상세 · 보조 작업</div></div>
    <ul className="layout-doc-guidelines">
      <li><strong>전역 탐색과 화면 내부 탐색을 구분해요.</strong><p>데스크톱의 로드맵·체크리스트·캘린더는 상단 주요 메뉴, 모바일은 하단 탐색으로 제공해요. 체크리스트 카테고리는 페이지 내부 사이드바 또는 가로 탭에 두고 전역 메뉴를 중복하지 않아요.</p></li>
      <li><strong>상단 바는 화면의 깊이에 맞춰요.</strong><p>최상위 화면은 Root Top Navigation, 상세는 뒤로가기, 작성은 닫기·저장을 사용해요. 모바일에서 브랜드 헤더와 페이지 상단 바를 연달아 쌓지 않고, 현재 역할에 맞는 하나의 상단 바를 구성해요.</p></li>
      <li><strong>Aside가 본문을 대체하지 않게 해요.</strong><p>항목을 선택하기 전에는 목록과 달력을 우선 보여줘요. 상세 패널을 열고 닫아도 선택한 항목과 원래 스크롤 위치를 찾을 수 있게 해요. 모달로 열 때는 초점 이동과 닫은 뒤 복귀를 함께 처리해요.</p></li>
    </ul>
  </div>;
}

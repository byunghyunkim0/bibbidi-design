export function Guidelines() {
  return <div className="page-header-doc">
    <ul className="page-header-doc-guidelines">
      <li><strong>본문의 도입부에 사용해요.</strong><p>PageHeader는 페이지 제목·설명·주요 행동을 묶어요. 뒤로가기·닫기와 상단 탐색은 TopNavigation, 상세 패널의 제목은 Panel.Header를 사용해요.</p></li>
      <li><strong>콘텐츠와 정책은 화면에서 전달해요.</strong><p>카테고리 이름, 완료 개수, 로그인 안내와 버튼의 동작은 사용처가 결정해요. navigation에는 접근성 이름이 있는 nav와 경로 목록을 조합하고, actions에는 Button·IconButton을 전달해요. 생략한 슬롯은 영역을 만들지 않아요.</p></li>
      <li><strong>부모 영역의 너비에 반응해요.</strong><p>제목은 기본 t2, 헤더 너비가 768px 미만이면 t3를 사용해요. 480px 미만이면 액션을 제목·설명 아래로 배치해요. 긴 제목은 줄바꿈하고 액션이 여러 개면 다음 줄로 이어져요. 뷰포트가 넓어도 좁은 본문에서는 같은 규칙을 적용해요.</p></li>
      <li><strong>주변 여백과 페이지 폭은 화면에서 정해요.</strong><p>PageContainer 안에서 사용하고, 본문과의 간격은 사용처의 바깥 배치로 관리해요. 내부 제목·설명·액션의 외형은 공용 규격을 사용해요. 배경색과 스크롤 고정은 제공하지 않아요.</p></li>
      <li><strong>제목 계층과 기존 포커스를 유지해요.</strong><p>페이지의 대표 제목은 h1로 두고, 예제나 하위 영역은 headingLevel을 지정해요. 버튼 ref와 이벤트는 actions에 전달하는 버튼에 연결해요. 레이어가 배경 조작을 막아야 하면 헤더의 표준 inert·aria-hidden 속성으로 연결해요.</p></li>
    </ul>
  </div>;
}

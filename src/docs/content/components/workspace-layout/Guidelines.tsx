export function Guidelines() {
  return <div className="workspace-layout-doc workspace-layout-doc-stack">
    <ul className="workspace-layout-doc-guidelines">
      <li><strong>화면에서 상태를 보관해요.</strong><p>선택 항목과 작성 중인 값은 레이아웃 바깥에서 관리하세요. 패널에서 Dialog·BottomSheet로 바뀌면 슬롯 내부 컴포넌트는 다시 마운트될 수 있어요. 입력에는 화면이 관리하는 value와 onChange를 전달해요.</p></li>
      <li><strong>레이어의 열기·닫기 책임을 연결해요.</strong><p>WorkspaceLayout은 위치만 정해요. 모달의 제목·초점 진입·가두기·Escape·배경 차단·스크롤 잠금은 사용하는 레이어가 담당해요. 닫은 뒤 원래 항목으로 초점을 복원하고, 화면 크기 전환 후에도 현재 작업을 계속할 수 있는지 확인하세요.</p></li>
      <li><strong>랜드마크를 중복하지 않아요.</strong><p>레이아웃의 영역 래퍼는 div예요. 페이지에서 main을 한 번 제공하고, 탐색 슬롯에는 이름이 있는 nav, 병렬 상세에는 이름이 있는 aside를 제공하세요. navigation → 본문 → 보조 영역의 DOM 순서를 유지해요.</p></li>
      <li><strong>스크롤은 필요한 곳에만 만들어요.</strong><p>기본은 페이지 스크롤이에요. 고정 높이의 앱을 구성한다면 화면에서 높이와 각 영역의 overflow를 정하세요. 하단 탐색·저장 버튼과 안전 영역을 위한 본문 여백도 화면이 확보해요.</p></li>
    </ul>
    <p>이 컴포넌트는 전역 헤더·하단 탐색·데이터 조회·URL 선택 상태를 포함하지 않아요. 화면별 기능은 같은 레이아웃 슬롯 안에서 조합해요.</p>
  </div>;
}

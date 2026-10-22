export function Guidelines() {
  return <div className="icon-button-doc">
    <ul className="icon-button-doc-guidelines">
      <li><strong>동작을 설명하는 이름을 붙여요</strong><p>aria-label은 필수예요. “돋보기”보다 “검색하기”, “엑스”보다 “닫기”처럼 실행할 동작을 적어요. 아이콘이 담긴 span은 스크린 리더에서 숨겨 이름을 중복해서 읽지 않아요.</p></li>
      <li><strong>익숙한 아이콘에 사용해요</strong><p>의미를 알아보기 어려운 기능은 텍스트가 있는 Button을 사용하세요. 아이콘에는 SVG나 장식용 이미지를 넣고 링크·버튼·입력 요소를 중첩하지 않아요.</p></li>
      <li><strong>키보드로 같은 동작을 제공해요</strong><p>네이티브 button이므로 Enter와 Space로 실행해요. 기본 type은 button이라 폼을 제출하지 않아요. 포커스 테두리를 유지하고, 토글은 고정된 이름과 aria-pressed를 함께 사용하세요.</p></li>
      <li><strong>배경에 맞는 색상과 여백을 선택해요</strong><p>아이콘과 주변 배경이 잘 구분되는 공통 토큰을 사용하세요. 버튼 사이에 충분한 간격을 두고 최소 클릭 영역을 줄이지 않아요. 모션 줄이기 설정에서는 배경 전환과 로딩 회전을 생략해요.</p></li>
    </ul>
    <p className="icon-button-doc-note"><a href="https://tossmini-docs.toss.im/tds-mobile/components/icon-button/" target="_blank" rel="noreferrer">Toss TDS IconButton</a>의 형태와 접근성 구성을 참고했어요. Bibbidi는 icon에 React 아이콘을 전달하며, name·src 기반의 Toss 에셋 조회는 제공하지 않아요.</p>
  </div>;
}

export function Guidelines() {
  return <div className="list-row-doc">
    <ul className="list-row-doc-guidelines">
      <li><strong>섹션 제목과 항목의 역할을 나눠요.</strong><p>목록이나 정보 그룹의 제목과 우측 액션은 <a href="#/list-header">ListHeader</a>로 구성해요. 헤더와 행의 좌우 여백을 맞추고, Panel·BottomSheet가 본문 여백을 제공하면 둘 다 horizontalPadding="none"을 지정해요. 이름·값 쌍은 ListRow.Description을 사용해요.</p></li>
      <li><strong>한 행에는 하나의 주요 목적을 담아요.</strong><p>설정, 일정, 예약 목록처럼 항목 이름과 보충 정보를 빠르게 훑을 때 사용해요. 여러 열의 값을 비교해야 하는 표와는 구분해요.</p></li>
      <li><strong>실행 영역과 컨트롤을 명확하게 나눠요.</strong><p>상세 정보를 여는 행은 onClick과 withArrow를 함께 사용해요. Switch나 IconButton이 있는 행은 onClick 없이 구성해 버튼 안에 다른 버튼이나 입력 요소가 들어가지 않게 해요.</p></li>
      <li><strong>보이는 텍스트로 이름을 전달해요.</strong><p>행 버튼은 내부 텍스트를 접근 가능한 이름으로 사용해요. 장식용 에셋은 aria-hidden="true", 이미지는 alt=""로 지정하세요. 고유한 정보를 담은 이미지는 대체 텍스트를 제공해요. 독립적인 컨트롤에는 aria-label이나 aria-labelledby를 연결해요.</p></li>
      <li><strong>선택 상태의 의미를 함께 전달해요.</strong><p>selected는 시각적 상태만 바꿔요. 현재 위치를 나타내는 탐색 행에는 aria-current, 눌림 상태를 유지하는 버튼에는 aria-pressed처럼 사용 목적에 맞는 속성을 전달하세요. selected가 클릭이나 선택 상태 변경을 대신하지는 않아요.</p></li>
      <li><strong>비활성 상태의 범위를 확인해요.</strong><p>disabled는 행 버튼의 초점과 실행을 막아요. aria-disabled는 초점을 유지하며 실행만 막아요. onClick이 없는 행의 disabled는 표시와 의미만 바꾸므로, 내부 Switch·IconButton도 각각 disabled로 지정하세요. 이용할 수 없는 이유는 설명으로 알려줘요.</p></li>
      <li><strong>목록 구조와 읽는 순서를 유지해요.</strong><p>여러 행은 이름이 있는 ul의 li 안에 각각 배치해요. 읽는 순서는 왼쪽, 본문, 오른쪽이에요. 긴 제목과 작은 화면에서도 내용이 줄바꿈되도록 하고, 로딩 행은 예상 콘텐츠와 같은 여백으로 구성해요.</p></li>
    </ul>
    <div className="list-row-doc-source">
      <p>참고: <a href="https://tossmini-docs.toss.im/tds-mobile/components/ListRow/list-row-overview/" target="_blank" rel="noreferrer">TDS · ListRow 이해하기 ↗</a> · <a href="https://tossmini-docs.toss.im/tds-mobile/components/ListRow/list-row-components/" target="_blank" rel="noreferrer">TDS · ListRow 영역 구성하기 ↗</a></p>
      <p>세 영역의 조합 방식과 여백·상태 구성을 참고해 Bibbidi의 색상·타이포그래피로 구현했어요. 텍스트는 top·middle·bottom과 align으로, 에셋은 공통 Asset으로 구성해요. TDS의 텍스트 스타일 코드, 전용 Lottie, shine·blink API는 제공하지 않아요.</p>
    </div>
  </div>;
}

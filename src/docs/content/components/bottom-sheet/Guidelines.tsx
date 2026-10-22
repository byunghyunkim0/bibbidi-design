export function Guidelines() {
  return <div className="bottom-sheet-doc">
    <ul className="bottom-sheet-doc-guidelines">
      <li><strong>한 번에 하나의 목적을 전달해요</strong><p>짧은 상세 설명이나 관련 선택을 담아요. 복잡한 입력과 긴 작업 흐름은 별도 화면으로 구성하세요.</p></li>
      <li><strong>제목과 실행 버튼을 명확하게 써요</strong><p>제목은 시트의 목적을 설명하고 버튼은 완료할 동작을 표현해요. header가 없으면 aria-label 또는 aria-labelledby로 구체적인 이름을 제공하세요.</p></li>
      <li><strong>키보드와 배경 동작을 관리해요</strong><p>네이티브 모달 dialog가 배경 상호작용을 막고 Tab 포커스를 내부에 유지해요. Escape, 배경, 닫기 버튼으로 닫으며 열기 전 요소로 초점을 돌려줘요. Select는 방향키로 항목을 선택해요.</p></li>
      <li><strong>긴 내용에서도 동작을 찾을 수 있어요</strong><p>본문만 스크롤하고 제목과 CTA를 고정해요. 모바일 안전 영역을 확보하며 모션 줄이기 설정에서는 등장 애니메이션을 생략해요. 드래그 닫기와 비모달 모드는 제공하지 않아요.</p></li>
    </ul>
    <p className="bottom-sheet-doc-source"><a href="https://tossmini-docs.toss.im/tds-mobile/components/bottom-sheet/" target="_blank" rel="noreferrer">Toss TDS BottomSheet</a>의 구성 방식을 참고해 Bibbidi의 색상·타이포그래피와 Button으로 구현했어요. API는 이 문서의 정의를 기준으로 사용하세요.</p>
  </div>;
}

export function Guidelines() {
  return <div className="bottom-sheet-doc">
    <ul className="bottom-sheet-doc-guidelines">
      <li><strong>현재 화면에서 끝낼 짧은 작업을 담아요.</strong><p>상세 설명, 단일 선택, 날짜·시간 선택에 사용해요. 여러 단계를 거치는 긴 작성은 별도 화면으로 구성하세요.</p></li>
      <li><strong>제목·설명·실행을 나눠요.</strong><p>header는 목적, headerDescription은 보충 설명, children은 본문, cta는 실행을 담당해요. header가 없으면 aria-label 또는 aria-labelledby로 이름을 지정하세요.</p></li>
      <li><strong>선택과 확정 시점을 구분해요.</strong><p>Select는 값을 전달하고 자동으로 닫지 않아요. 선택 즉시 완료할지, 임시 선택을 확인 버튼으로 확정할지는 호출부에서 정해요. 취소가 필요하면 패널을 열 때 확정값을 복사하고 확인 전 닫기는 임시 선택을 버리세요.</p></li>
      <li><strong>닫기와 초점 복귀를 함께 확인해요.</strong><p>상단 X 닫기 버튼 없이 핸들·제목·설명·빈 영역을 아래로 드래그해 닫아요. 본문 스크롤과 버튼·입력·선택 조작을 우선해요. 배경과 Escape도 취소 동작을 제공해요. 키보드·스크린 리더 사용자는 핸들을 실행해 닫을 수 있어요. 네이티브 모달이 배경 조작을 막고 Tab을 내부에 유지해요. 종료 애니메이션 뒤에 모달과 스크롤 잠금을 해제하고 열기 전 요소로 초점을 돌려요. 종료가 끝나기 전에는 컴포넌트를 제거하지 마세요.</p></li>
      <li><strong>작은 화면과 키보드에서도 실행할 수 있어야 해요.</strong><p>본문만 스크롤하고 CTA에 안전 영역 여백을 둬요. 입력이 있으면 hasTextField를 켜고 실제 기기의 키보드와 큰 글자에서도 입력·확인 버튼이 보이는지 확인하세요.</p></li>
    </ul>
    <p className="bottom-sheet-doc-source"><a href="https://tossmini-docs.toss.im/tds-mobile/components/bottom-sheet/" target="_blank" rel="noreferrer">Toss TDS BottomSheet</a>의 구성과 닫기·입력 대응 원칙을 참고했어요. Bibbidi는 자체 토큰·Button과 네이티브 dialog로 구현해요. 화면 전체 확장과 비모달·포커스 잠금 해제는 제공하지 않아요. Select의 onChange는 이벤트 대신 선택한 문자열을 전달해요. 지원 속성은 API 탭에서 확인하세요.</p>
  </div>;
}

export function Types() {
  return <div className="dialog-doc dialog-doc-stack">
    <p className="dialog-doc-intro">모달이 열리면 현재 화면과의 상호작용을 잠시 멈추고 메시지와 선택에 집중해요. 제목, 선택적인 설명, 실행 버튼으로 구성하며 같은 Dialog 페이지에서 두 유형을 함께 다뤄요.</p>
    <div className="dialog-doc-grid">
      <div className="dialog-doc-example"><span className="dialog-doc-kicker">ONE ACTION</span><h3>AlertDialog</h3><p>사용자가 내용을 읽고 확인하는 알림이에요. 상담 접수나 처리 결과처럼 한 가지 응답으로 충분할 때 사용해요.</p><div className="dialog-doc-anatomy"><strong>제목</strong><span>설명 · 선택 사항</span><span>AlertButton · 확인</span></div></div>
      <div className="dialog-doc-example"><span className="dialog-doc-kicker">TWO ACTIONS</span><h3>ConfirmDialog</h3><p>실행 전 선택이 필요한 확인이에요. 취소 버튼과 실행 버튼을 함께 두고 각 선택의 결과를 명확히 알려요.</p><div className="dialog-doc-anatomy"><strong>제목</strong><span>설명 · 선택 사항</span><span>CancelButton · 취소 / ConfirmButton · 실행</span></div></div>
    </div>
    <p className="dialog-doc-note">공통 Dialog는 title, description, actions로 직접 조합할 수 있어요. 기본 유형은 AlertDialog와 ConfirmDialog를 먼저 사용하세요.</p>
  </div>;
}

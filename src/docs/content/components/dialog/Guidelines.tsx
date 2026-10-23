export function Guidelines() {
  return <div className="dialog-doc">
    <ul className="dialog-doc-guidelines">
      <li><strong>멈춰서 확인할 내용에 사용해요.</strong><p>현재 작업을 가리고 선택을 요구하므로 중요한 안내와 실행 확인에 사용해요. 가벼운 상태 피드백은 Toast, 자세한 탐색이나 입력은 별도 화면을 고려해요.</p></li>
      <li><strong>제목은 결정할 내용을, 버튼은 결과를 설명해요.</strong><p>“정말 진행할까요?”보다 무엇이 달라지는지 알려줘요. “예/아니오” 대신 “예약 유지/예약 취소”처럼 구체적으로 쓰고, 중요한 취소·삭제에는 danger 버튼을 사용해요.</p></li>
      <li><strong>초점이 모달 안에서 이동하고 원래 자리로 돌아가요.</strong><p>네이티브 showModal()로 배경 상호작용을 막고, Tab·Shift+Tab은 내부 컨트롤 사이에서 순환해요. 확인 버튼 또는 먼저 배치한 취소 버튼에 초점을 주고, 닫은 뒤에는 열기 전 요소로 복귀해요. initialFocusRef로 내부 초점을 지정할 수 있어요.</p></li>
      <li><strong>스크린 리더가 제목과 설명을 읽을 수 있게 해요.</strong><p>제목과 설명을 자동으로 연결하고 aria-modal을 적용해요. 긴 본문은 Tab으로 본문 영역에 초점을 준 뒤 방향키·PageDown으로 스크롤할 수 있어요. 여러 문단이나 목록을 넣을 때는 적절한 HTML 구조를 유지해요.</p></li>
      <li><strong>닫을 수 있는 경로를 남겨요.</strong><p>배경과 Escape를 모두 막았다면 동작 가능한 버튼을 제공해요. 비동기 처리 중에는 중복 실행을 막고, 실패 시 버튼을 다시 사용할 수 있게 복구해요. 여러 모달을 연달아 겹치는 흐름은 피하세요.</p></li>
    </ul>
    <p className="dialog-doc-source">참고: <a href="https://tossmini-docs.toss.im/tds-mobile/components/Dialog/dialog/" target="_blank" rel="noreferrer">TDS · Dialog</a> · <a href="https://tossmini-docs.toss.im/tds-mobile/components/Dialog/alert-dialog/" target="_blank" rel="noreferrer">AlertDialog</a> · <a href="https://tossmini-docs.toss.im/tds-mobile/components/Dialog/confirm-dialog/" target="_blank" rel="noreferrer">ConfirmDialog</a><br />두 유형의 구성과 콘텐츠 처리를 참고하고 Bibbidi의 토큰과 Button을 적용했어요. API 탭은 이 프로젝트의 구현을 기준으로 해요.</p>
  </div>;
}

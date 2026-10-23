export function Guidelines() {
  return <div className="toast-doc">
    <ul className="toast-doc-guidelines">
      <li><strong>한 번에 읽을 수 있는 결과를 전해요.</strong><p>“저장했어요”, “링크를 복사했어요”처럼 무엇이 완료됐는지 적어요. 필수 확인이나 중요한 선택은 Dialog로 전달하고, 화면에 계속 남아야 하는 오류는 해당 위치에 표시해요.</p></li>
      <li><strong>사용자의 현재 초점을 유지해요.</strong><p>열릴 때 초점을 강제로 옮기지 않아요. 메시지는 별도의 라이브 영역에서 읽고, 액션과 닫기 버튼은 Tab으로 접근해요. 토스트 안에 초점이 있는 상태에서 닫히면 이전에 초점을 두었던 요소로 복귀해요.</p></li>
      <li><strong>대부분의 알림은 정중하게 읽어요.</strong><p>기본 aria-live="polite"는 현재 읽기를 기다려요. 즉각적인 안내가 필요한 경우에만 assertive를 사용하고, 아이콘 없이 메시지만으로도 의미를 전달해요. leftAddon은 장식용이므로 상호작용 요소를 넣지 않아요.</p></li>
      <li><strong>읽을 시간과 다시 확인할 경로를 제공해요.</strong><p>긴 문장이나 되돌리기 액션에는 충분한 duration을 지정해요. 시간에 민감한 필수 행동은 토스트에만 두지 않아요. duration=0에는 dismissible 또는 별도 닫기 경로를 제공하고 모션 줄이기 설정에서는 전환 애니메이션을 생략해요.</p></li>
      <li><strong>중요한 버튼과 메시지를 가리지 않아요.</strong><p>상단 헤더와 하단 고정 CTA의 높이에 맞게 오프셋을 지정해요. 같은 위치에 여러 토스트를 동시에 띄우지 않고, 모달이 열려 있으면 모달 안에서 결과를 전달해요.</p></li>
    </ul>
    <p className="toast-doc-source"><a href="https://tossmini-docs.toss.im/tds-mobile/components/toast/" target="_blank" rel="noreferrer">참고: Toss Design System · Toast ↗</a><br />위치, 아이콘·하단 액션과 일시 알림 구성을 참고하고 Bibbidi 토큰을 적용했어요. API 탭은 이 프로젝트의 구현을 기준으로 해요.</p>
  </div>;
}

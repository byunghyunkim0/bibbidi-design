export function Guidelines() {
  return (
    <div className="switch-doc">
      <ul className="switch-doc-guidelines">
        <li><strong>즉시 반영하는 설정에 사용해요.</strong><p>알림 수신처럼 켜고 끄는 설정에 사용해요. 제출 전에 여러 항목을 고르는 상황이나 약관 동의에는 체크박스를 사용하세요.</p></li>
        <li><strong>설정 이름을 고정해요.</strong><p>“일정 알림”처럼 설정의 대상을 써요. 켜짐과 꺼짐에 따라 이름을 바꾸지 않아요. label로 감싸거나 htmlFor와 id를 연결하면 문구를 눌러도 전환할 수 있어요. 별도 문구가 없다면 aria-label을 제공하세요.</p></li>
        <li><strong>키보드와 보조 기술을 지원해요.</strong><p>Tab으로 초점을 이동하고 Space로 전환해요. role="switch"와 네이티브 checked 상태로 역할과 상태를 전달해요. disabled는 초점 이동과 조작을 막아요. 설명이 필요하면 aria-describedby로 연결하세요.</p></li>
        <li><strong>터치 영역과 상태를 구분해요.</strong><p>트랙은 52 × 32px, 실제 입력 영역은 52 × 44px이에요. 켜짐은 골드 배경과 손잡이 위치로 표현해요. 비활성화하면 불투명도를 낮추고, 키보드 초점은 포커스 토큰으로 표시해요.</p></li>
      </ul>
      <p className="switch-doc-source"><a href="https://tossmini-docs.toss.im/tds-mobile/components/switch/" target="_blank" rel="noreferrer">참고: Toss Design System · Switch ↗</a><br />상태와 터치 효과 구성을 참고하고, 색상과 포커스는 Bibbidi 토큰을 적용했어요.</p>
    </div>
  );
}

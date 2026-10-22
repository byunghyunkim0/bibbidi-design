export function Guidelines() {
  return (
    <div className="tab-doc">
      <ul className="tab-doc-guidelines">
        <li><strong>같은 맥락의 콘텐츠를 전환해요.</strong><p>한 화면에서 동등한 콘텐츠를 나눌 때 사용해요. 다른 페이지로 이동하는 메뉴에는 링크를 사용하세요. 기본 배치는 2~4개를 권장하고, 항목이 많으면 fluid를 사용해요.</p></li>
        <li><strong>선택 상태와 콘텐츠를 함께 바꿔요.</strong><p>onChange에서 선택값을 갱신하고, 하나의 Tab.Item만 selected로 지정해요. 각 탭에 고유한 id와 aria-controls를 지정하고, 연결된 콘텐츠에 role="tabpanel"과 aria-labelledby를 제공하세요. 선택되지 않은 패널은 hidden으로 숨겨요.</p></li>
        <li><strong>키보드로도 이동할 수 있어요.</strong><p>Tab 키로 선택된 탭에 진입하고 좌우 방향키로 선택과 초점을 함께 옮겨요. Home과 End는 처음과 마지막 활성 항목으로 이동해요. 비활성 항목은 건너뛰고 끝에서는 반대편으로 이어져요. 콘텐츠 영역은 tabIndex={0}으로 접근할 수 있게 해주세요.</p></li>
        <li><strong>이름과 상태를 명확히 전달해요.</strong><p>Tab에 aria-label 또는 aria-labelledby로 그룹 이름을 제공해요. 아이콘만 있는 항목에는 별도 aria-label이 필요해요. redBean과 aria-label을 함께 쓰면 업데이트 여부도 aria-label에 포함하세요. 초점 테두리를 제공하고, 모션 줄이기 설정에서는 밑줄 애니메이션을 꺼요.</p></li>
      </ul>
      <p className="tab-doc-source"><a href="https://tossmini-docs.toss.im/tds-mobile/components/tab/" target="_blank" rel="noreferrer">참고: Toss Design System · Tab ↗</a><br />토스의 옵션 구성을 참고하고, bibbidi 프로젝트의 준비 카테고리 탭처럼 움직이는 밑줄을 적용했어요. 색상과 타이포그래피는 현재 Bibbidi 디자인 토큰을 사용해요.</p>
    </div>
  );
}

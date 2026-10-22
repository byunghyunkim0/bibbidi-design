export function Guidelines() {
  return (
    <div className="segmented-doc">
      <ul className="segmented-doc-guidelines">
        <li><strong>하나의 옵션을 고를 때 사용해요.</strong><p>필터, 기간, 보기 방식처럼 같은 목적의 선택지를 묶어요. 문구는 짧고 구분하기 쉽게 작성해요. 콘텐츠 패널을 전환하는 탭에는 Tabs를, 여러 값을 동시에 선택할 때는 Checkbox를 사용하세요.</p></li>
        <li><strong>그룹과 항목에 이름을 제공해요.</strong><p>그룹은 radiogroup, 항목은 radio로 전달되며 aria-checked는 자동으로 갱신돼요. 그룹에는 aria-label 또는 aria-labelledby를 지정하세요. 아이콘만 사용하는 항목에는 개별 aria-label도 필요해요.</p></li>
        <li><strong>키보드로 선택할 수 있어요.</strong><p>Tab 키로 선택된 항목에 진입하고, 방향키로 초점과 선택을 함께 옮겨요. Home과 End는 첫 번째와 마지막 활성 항목으로 이동해요. 비활성 항목을 건너뛰고 끝에서는 반대편으로 이어져요. Space와 Enter로도 선택할 수 있어요.</p></li>
        <li><strong>선택값은 항목의 value와 맞춰요.</strong><p>각 항목의 value는 그룹 안에서 유일해야 해요. value와 defaultValue를 함께 지정하지 말고, 사용 도중 상태 관리 방식을 바꾸지 마세요. 선택한 항목을 삭제하거나 비활성화하면 유효한 선택값으로 갱신해주세요. 초기값을 생략하면 선택 없이 시작해요.</p></li>
        <li><strong>선택과 초점을 함께 확인해요.</strong><p>밝은 배경과 굵은 글씨로 선택을 구분하고, 키보드 초점에는 테두리를 표시해요. 시스템의 모션 줄이기 설정에서는 선택 배경의 이동 애니메이션을 꺼요. 폼 제출 시에는 선택값을 별도 필드에 연결하세요.</p></li>
      </ul>
      <p className="segmented-doc-source"><a href="https://tossmini-docs.toss.im/tds-mobile/components/segmented-control/" target="_blank" rel="noreferrer">참고: Toss Design System · Segmented Control ↗</a><br />토스의 단일 선택 방식과 옵션 구성을 참고했어요. 배경, 텍스트, 초점 색상과 타이포그래피는 Bibbidi의 공통 디자인 토큰을 사용해요.</p>
    </div>
  );
}

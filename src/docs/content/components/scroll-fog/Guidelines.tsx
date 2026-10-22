export function Guidelines() {
  return (
    <div className="scroll-fog-doc">
      <ul className="scroll-fog-doc-guidelines">
        <li><strong>콘텐츠와 겹쳐지는 효과예요.</strong><p>부모에 높이와 너비를 정해 스크롤 영역을 만들어요. Fog는 레이아웃 공간을 차지하지 않고 가장자리의 콘텐츠를 투명하게 가려요. 배경색을 덧칠하지 않아 현재 표면 색상에 자연스럽게 이어져요.</p></li>
        <li><strong>끝에 도달해도 내용을 읽을 수 있게 해요.</strong><p>적용 방향마다 최소 20px, 깊이를 키웠다면 그 깊이 이상의 콘텐츠 패딩을 확보하세요. 화면 전체 높이의 세로 영역은 상단 20px·하단 80px, 가로 영역은 좌우 20px부터 검토해요.</p></li>
        <li><strong>키보드 접근을 유지해요.</strong><p>스크롤 뷰포트는 기본 tabIndex=0으로 키보드 초점을 받아요. aria-label 또는 aria-labelledby로 이름을 제공하고, 독립된 영역이면 role="region"을 함께 지정하세요. 스크롤바를 숨겨도 방향키와 터치 스크롤은 유지돼요.</p></li>
        <li><strong>효과가 콘텐츠를 대신하지 않아요.</strong><p>스크롤 중에도 버튼 클릭과 텍스트 선택을 그대로 사용할 수 있어요. 고대비 모드에서는 마스크를 해제해 콘텐츠와 초점이 선명하게 보이도록 해요.</p></li>
      </ul>
      <p className="scroll-fog-doc-source"><a href="https://seed-design.io/components/scroll-fog" target="_blank" rel="noreferrer">참고: SEED Design · Scroll Fog ↗</a><br /><a href="https://seed-design.io/react/components/scroll-fog" target="_blank" rel="noreferrer">React 사용 예제 ↗</a><br />SEED의 배치·패딩 원칙과 옵션 구성을 참고하고, 색상과 초점 표시는 Bibbidi 토큰을 사용해요.</p>
    </div>
  );
}

export function Guidelines() {
  return <div className="top-navigation-doc">
    <ul className="top-navigation-doc-guidelines">
      <li><strong>화면의 깊이와 목적을 알려줘요.</strong><p>Root는 홈·준비 현황 같은 시작 화면에 사용하고, Standard는 상세·편집처럼 현재 위치가 중요한 화면에 사용해요. 브랜드는 홈 링크와 함께, 제목은 한눈에 이해할 수 있는 짧은 말로 작성해요.</p></li>
      <li><strong>뒤로가기와 닫기의 결과를 구분해요.</strong><p>이전 화면으로 돌아가는 이동은 BackButton, 작성이나 독립된 흐름의 종료는 CloseButton을 사용해요. 입력 내용의 보존과 종료 확인은 화면에서 처리해요. 버튼의 기본 라벨을 “웨딩홀 목록으로”처럼 구체적으로 바꿀 수 있어요.</p></li>
      <li><strong>주요 액션을 남기고 나머지는 더보기로 모아요.</strong><p>아이콘 버튼은 1~2개, 텍스트 버튼은 1개를 권장해요. 중요한 내용이 말줄임된다면 액션 수를 줄이세요. Menu와 조합하면 관심 목록·노트 같은 보조 작업을 넣을 수 있어요.</p></li>
      <li><strong>아이콘의 이름과 처리 상태를 전달해요.</strong><p>IconButton의 aria-label은 필수예요. 토글은 aria-pressed, 저장 중은 loading과 “저장 중” 이름으로 알려요. 키보드 Tab으로 버튼에 접근하고 Enter·Space로 실행해요. 모든 버튼의 터치 영역은 최소 44px이에요.</p></li>
      <li><strong>스크롤과 안전 영역을 화면 레이아웃에 맞춰요.</strong><p>sticky는 가장 가까운 스크롤 영역에 고정돼요. 상위 고정 헤더가 있으면 --top-navigation-offset을 설정하고, safeArea는 뷰포트 최상단의 여백을 이 컴포넌트가 담당할 때만 켜요. 별도 레이아웃에서 같은 여백을 중복 적용하지 않아요.</p></li>
    </ul>
    <p className="top-navigation-doc-source"><a href="https://seed-design.io/components/top-navigation" target="_blank" rel="noreferrer">참고: SEED Design · Top Navigation ↗</a><br />화면 깊이에 따른 구성과 뒤로가기·닫기 구분을 참고했어요. Bibbidi의 브랜드·타이포그래피와 기존 IconButton·Menu를 조합해 홈·상세·작성 화면에 맞췄어요.</p>
  </div>;
}

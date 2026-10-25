import { tokenValue } from '../../../lib/token-values';

export function HeaderBehavior() {
  return <div className="app-layout-doc app-layout-doc-stack">
    <p>AppLayout은 헤더의 고정 위치·쌓임 순서·배경과 본문의 스크롤 관계를 관리해요. 서비스 레이아웃은 실제 메뉴·로그인 상태·페이지를 연결하고, 헤더 콘텐츠는 로고와 탐색·버튼을 구성해요.</p>
    <ul className="app-layout-doc-rules">
      <li><strong>같은 스크롤 영역에 둬요.</strong> header 슬롯과 children은 같은 AppLayout 아래에 배치돼요. document는 문서 전체, contained는 AppLayout 자체가 스크롤돼요. 본문에 별도의 overflow: auto를 추가하면 헤더 뒤로 지나가는 관계가 끊어져요.</li>
      <li><strong>스크롤바 표시만 선택할 수 있어요.</strong> hideScrollBar를 켜면 휠·터치·키보드 스크롤과 앵커 이동은 유지하고 바만 숨겨요. 패널·메뉴 내부의 스크롤바는 그대로 둬요. document에서는 AppLayout이 있는 문서의 스크롤바에만 적용되며, 화면에서 사라지거나 옵션을 끄면 원래 표시로 돌아와요.</li>
      <li><strong>고정과 배경을 따로 선택해요.</strong> static은 일반 흐름, sticky는 상단 0에 유지돼요. solid는 앱 배경색으로 덮고, fade는 헤더 콘텐츠 아래에 {tokenValue('--layout-gutter-desktop')} 높이의 투명 그라디언트를 더해요. 처음에는 그 공간 다음에 본문이 시작되고, 스크롤하면 본문이 그 아래를 지나가요.</li>
      <li><strong>안쪽 헤더는 배치를 중복하지 않아요.</strong> header 슬롯에는 일반 header나 탐색 콘텐츠를 넣어요. <a href="#/top-navigation">Top Navigation</a>을 넣을 때는 sticky를 false로 하고 배경을 투명하게 지정해 AppLayout의 표면을 사용하세요. 안전 영역은 헤더 콘텐츠에서 한 번만 처리해요.</li>
      <li><strong>앵커와 키보드 초점의 가림을 줄여요.</strong> 실제 헤더 높이는 ResizeObserver로 확인해요. contained는 스크롤 상단 여백에 반영하고, document는 본문의 id·링크·버튼·입력 요소 등에 스크롤 여백을 적용해요. 헤더가 여러 줄로 바뀌거나 글꼴이 로드되면 다시 측정해요.</li>
      <li><strong>헤더와 일반 본문의 층을 구분해요.</strong> AppLayout 안에서 헤더의 z-index는 2예요. 본문의 일반 sticky 요소는 그보다 낮게 배치하세요. 대화상자는 네이티브 상단 레이어나 별도 포털을 사용하고, 서비스의 모달·초점 정책은 서비스 레이아웃에서 연결해요.</li>
    </ul>
    <p>기존 ServiceLayout의 본문만 스크롤하는 구조를 옮길 때는 스크롤 ref·경로 변경 시 초기화·모달 스크롤 잠금의 대상을 새 스크롤 영역에 함께 연결하세요. contained에서는 AppLayout의 ref와 onScroll로 해당 영역에 접근할 수 있어요.</p>
  </div>;
}

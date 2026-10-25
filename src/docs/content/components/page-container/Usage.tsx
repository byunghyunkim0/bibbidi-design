import { tokenValue } from '../../../lib/token-values';

export function Usage() {
  return <div className="page-container-doc page-container-doc-stack">
    <p>읽기 중심 화면에는 content, 체크리스트·캘린더에는 wide, 한 가지 입력에 집중하는 화면에는 focus, 로그인 소개와 폼을 함께 배치할 때는 auth를 사용해요.</p>
    <p>모바일·태블릿·데스크톱의 좌우 여백은 각각 {tokenValue('--layout-margin-mobile')}·{tokenValue('--layout-margin-tablet')}·{tokenValue('--layout-margin-desktop')}이에요. 최대 너비는 여백을 제외한 콘텐츠 너비예요. 부모가 좁으면 부모 너비 안에서 줄어들어요.</p>
    <pre className="page-container-doc-code"><code>{`<AppLayout>
  <main>
    <PageContainer width="wide">
      <WorkspaceLayout navigation={categories}>
        {taskList}
      </WorkspaceLayout>
    </PageContainer>
  </main>
</AppLayout>`}</code></pre>
    <p>페이지 바깥에서 한 번 사용해요. 내부 카드나 상세 패널에 중첩하면 바깥 여백이 반복돼요. 상하 여백·안전 영역·고정 탐색 높이는 화면에서 정하고, 스크롤은 기본 문서 흐름을 유지해요.</p>
    <p>화면 전체 배경과 최소 높이는 바깥의 <a href="#/app-layout">App Layout</a>에서 관리해요. PageContainer는 배경을 지정하지 않아요. 영역 배치는 <a href="#/workspace-layout">Workspace Layout</a>, 목적별 기준은 <a href="#/layout">Layout 파운데이션</a>을 참고하세요.</p>
  </div>;
}

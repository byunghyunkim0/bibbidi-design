import { tokenValue } from '../../../lib/token-values';

export function Usage() {
  return <div className="app-layout-doc app-layout-doc-stack">
    <p>서비스의 최상위에서 한 번 사용해요. 공통 헤더와 페이지 본문을 함께 감싸고, PageContainer보다 바깥에 배치해 화면 양옆 여백까지 배경을 채워요.</p>
    <pre className="app-layout-doc-code"><code>{`import { AppLayout } from './components/app-layout';
import { PageContainer } from './components/page-container';
import { WorkspaceLayout } from './components/workspace-layout';

<AppLayout>
  {header}
  <main>
    <PageContainer width="wide">
      <WorkspaceLayout navigation={categories}>
        {taskList}
      </WorkspaceLayout>
    </PageContainer>
  </main>
</AppLayout>`}</code></pre>
    <p>앱 배경은 <code>--color-bg-layer-basement</code> ({tokenValue('--color-bg-layer-basement')}), 기본 글자색은 <code>--color-fg-neutral</code> ({tokenValue('--color-fg-neutral')})을 사용해요. 공통 색상을 바꿀 때는 src/styles/tokens.css의 해당 토큰을 수정하세요. 카드·입력창·다이얼로그의 표면은 각 컴포넌트가 <code>--color-bg-layer-default</code> ({tokenValue('--color-bg-layer-default')})로 관리해요.</p>
    <p>최소 높이는 100dvh이고, 미지원 환경에서는 100vh를 사용해요. 콘텐츠가 길면 자연스럽게 늘어나며 별도 스크롤 영역을 만들지 않아요. 기본 body 여백은 서비스의 전역 스타일에서 0으로 설정하세요.</p>
    <p>헤더·main·탐색 랜드마크는 자식으로 직접 구성해요. 상하 간격과 고정 탐색의 공간, 안전 영역은 화면과 탐색 컴포넌트에서 정해요. AppLayout을 카드나 패널 안에 중첩하지 마세요.</p>
    <p>본문 너비·좌우 여백은 <a href="#/page-container">Page Container</a>, 탐색·본문·상세 배치는 <a href="#/workspace-layout">Workspace Layout</a>을 사용해요. 두 컴포넌트의 배경은 투명하게 유지해 AppLayout의 배경이 이어지도록 해요.</p>
  </div>;
}

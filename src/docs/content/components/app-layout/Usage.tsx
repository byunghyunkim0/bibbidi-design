import { tokenValue } from '../../../lib/token-values';

export function Usage() {
  return <div className="app-layout-doc app-layout-doc-stack">
    <p>서비스의 최상위에서 한 번 사용해요. 공통 헤더와 페이지 본문을 함께 감싸고, PageContainer보다 바깥에 배치해 화면 양옆 여백까지 배경을 채워요.</p>
    <pre className="app-layout-doc-code"><code>{`import { AppLayout } from './components/app-layout';
import { PageContainer } from './components/page-container';
import { WorkspaceLayout } from './components/workspace-layout';

<AppLayout
  header={header}
  headerPosition="sticky"
  headerTone="fade"
  scroll="document"
  hideScrollBar
>
  <main>
    <PageContainer width="wide">
      <WorkspaceLayout navigation={categories}>
        {taskList}
      </WorkspaceLayout>
    </PageContainer>
  </main>
</AppLayout>`}</code></pre>
    <p>앱 배경은 <code>--color-bg-layer-basement</code> ({tokenValue('--color-bg-layer-basement')}), 기본 글자색은 <code>--color-fg-neutral</code> ({tokenValue('--color-fg-neutral')})을 사용해요. 공통 색상을 바꿀 때는 src/styles/tokens.css의 해당 토큰을 수정하세요. 카드·입력창·다이얼로그의 표면은 각 컴포넌트가 <code>--color-bg-layer-default</code> ({tokenValue('--color-bg-layer-default')})로 관리해요.</p>
    <p>기본 scroll="document"는 최소 높이 100dvh(100vh 폴백)를 사용하고, 내용이 길면 문서와 함께 늘어나요. scroll="contained"는 화면 높이 안에서 AppLayout 자체를 스크롤해요. contained에 고정 높이가 필요하면 style이나 className으로 height와 min-height를 함께 지정하세요. 기본 body 여백은 서비스의 전역 스타일에서 0으로 설정하세요.</p>
    <p>header에는 헤더 콘텐츠를, children에는 main·탐색 등 나머지 화면을 넣어요. header 슬롯은 div로 감싸므로 header 랜드마크는 콘텐츠에서 제공해요. header를 생략하면 기존처럼 children을 바로 렌더링해요. 상하 간격·안전 영역·하단 탐색은 화면과 탐색 컴포넌트에서 정하고 AppLayout을 카드나 패널 안에 중첩하지 마세요.</p>
    <p>본문 너비·좌우 여백은 <a href="#/page-container">Page Container</a>, 탐색·본문·상세 배치는 <a href="#/workspace-layout">Workspace Layout</a>을 사용해요. 두 컴포넌트의 배경은 투명하게 유지해 AppLayout의 배경이 이어지도록 해요.</p>
  </div>;
}

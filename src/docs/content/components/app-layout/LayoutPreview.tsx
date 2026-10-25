import { Preview } from '../../../components/Preview';

export function LayoutPreview() {
  return <div className="app-layout-doc app-layout-doc-stack">
    <Preview title="App Layout" caption="AppLayout · PageContainer · WorkspaceLayout 조합">
      <iframe className="app-layout-doc-frame" title="App Layout 서비스 화면 미리보기" src="./workspace-preview.html" lang="ko" />
    </Preview>
    <p>밝은 회색 앱 배경은 본문 양옆과 내용 아래까지 채워요. 카드는 흰색 표면을 사용하며, 배경과 테두리로 영역을 구분해요. 내용이 길어지면 화면과 함께 늘어나요. <a href="./workspace-preview.html" target="_blank" rel="noreferrer">새 창에서 실제 크기로 보기 ↗</a></p>
  </div>;
}

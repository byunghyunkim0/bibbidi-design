import { Preview } from '../../../components/Preview';

export function LayoutPreview() {
  return <div className="app-layout-doc app-layout-doc-stack">
    <Preview title="App Layout" caption="스크롤하며 헤더의 배치와 배경을 비교해보세요">
      <iframe className="app-layout-doc-frame" title="App Layout 헤더와 본문 스크롤 미리보기" src="./app-layout-preview.html" lang="ko" />
    </Preview>
    <p>헤더 고정·배경·스크롤 방식을 바꿔보세요. 같은 화면에서 본문이 헤더 뒤로 지나가는 모습과 마지막 할 일로 이동하는 동작을 확인할 수 있어요. <a href="./app-layout-preview.html" target="_blank" rel="noreferrer">새 창에서 실제 크기로 보기 ↗</a></p>
  </div>;
}

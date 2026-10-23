export function Api() {
  return <div className="page-container-doc page-container-doc-stack">
    <p>div로 렌더링해요. 표준 div 속성과 ref를 전달할 수 있어요. main 같은 페이지 랜드마크는 사용하는 화면에서 제공해요.</p>
    <pre className="page-container-doc-code"><code>{`import { PageContainer } from './components/page-container';
import type { PageContainerProps, PageContainerWidth } from './components/page-container';

<main>
  <PageContainer width="wide">{children}</PageContainer>
</main>`}</code></pre>
    <div className="page-container-doc-table-wrap" role="region" aria-label="PageContainer 속성" tabIndex={0}>
      <table className="page-container-doc-table"><thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
        <tbody>
          <tr><th scope="row">width</th><td><code>'content' | 'wide' | 'focus' | 'auth'</code></td><td>content</td><td>대응하는 --layout-width-* 최대 너비</td></tr>
          <tr><th scope="row">children</th><td>ReactNode</td><td>—</td><td>페이지 내용</td></tr>
          <tr><th scope="row">className / style</th><td>표준 div 속성</td><td>—</td><td>상하 여백 등 화면별 스타일. 너비와 바깥 여백은 컴포넌트 기준을 유지하세요.</td></tr>
          <tr><th scope="row">ref</th><td>Ref&lt;HTMLDivElement&gt;</td><td>—</td><td>컨테이너 요소 참조</td></tr>
        </tbody></table>
    </div>
    <p>공통 tokens.css가 필요해요. 여백은 뷰포트 중단점에 따라 바뀌어요. md·lg 토큰을 변경하면 PageContainer.css와 WorkspaceLayout.css의 미디어 조건도 함께 맞추세요.</p>
  </div>;
}

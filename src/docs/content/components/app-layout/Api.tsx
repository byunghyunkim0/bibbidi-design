export function Api() {
  return <div className="app-layout-doc app-layout-doc-stack">
    <p>div로 렌더링하며 표준 div 속성과 ref를 전달할 수 있어요. 공통 tokens.css를 먼저 불러오세요.</p>
    <pre className="app-layout-doc-code"><code>{`import { AppLayout } from './components/app-layout';
import type { AppLayoutProps } from './components/app-layout';

<AppLayout id="service-root">
  {header}
  <main>{children}</main>
</AppLayout>`}</code></pre>
    <div className="app-layout-doc-table-wrap" role="region" aria-label="AppLayout 속성" tabIndex={0}>
      <table className="app-layout-doc-table"><thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">설명</th></tr></thead>
        <tbody>
          <tr><th scope="row">children</th><td>ReactNode</td><td>공통 헤더와 페이지 본문 등 서비스 화면</td></tr>
          <tr><th scope="row">className / style</th><td>표준 div 속성</td><td>최상위 요소에 적용할 추가 스타일</td></tr>
          <tr><th scope="row">ref</th><td>Ref&lt;HTMLDivElement&gt;</td><td>최상위 요소 참조</td></tr>
          <tr><th scope="row">기타 div 속성</th><td>ComponentPropsWithRef&lt;'div'&gt;</td><td>id, data-*, aria-*와 이벤트 등을 전달</td></tr>
        </tbody></table>
    </div>
    <p>배경과 글자색은 공통 색상 토큰을 사용해요. 컴포넌트는 너비 제한·바깥 여백·고정 높이·스크롤 잠금을 적용하지 않아요.</p>
  </div>;
}

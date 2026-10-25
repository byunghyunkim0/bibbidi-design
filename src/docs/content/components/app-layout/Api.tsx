export function Api() {
  return <div className="app-layout-doc app-layout-doc-stack">
    <p>div로 렌더링하며 표준 div 속성과 ref를 전달할 수 있어요. 공통 tokens.css를 먼저 불러오세요.</p>
    <pre className="app-layout-doc-code"><code>{`import { AppLayout } from './components/app-layout';
import type {
  AppLayoutProps, AppLayoutScroll,
  AppLayoutHeaderPosition, AppLayoutHeaderTone,
} from './components/app-layout';

<AppLayout id="service-root"
  header={header}
  headerPosition="sticky"
  headerTone="fade"
  scroll="contained"
  hideScrollBar
>
  <main>{children}</main>
</AppLayout>`}</code></pre>
    <div className="app-layout-doc-table-wrap" role="region" aria-label="AppLayout 속성" tabIndex={0}>
      <table className="app-layout-doc-table"><thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">설명</th></tr></thead>
        <tbody>
          <tr><th scope="row">children</th><td>ReactNode</td><td>공통 헤더와 페이지 본문 등 서비스 화면</td></tr>
          <tr><th scope="row">header</th><td>ReactNode</td><td>생략 가능. 공통 배치를 적용할 헤더 콘텐츠. header 랜드마크는 직접 제공해요.</td></tr>
          <tr><th scope="row">headerPosition</th><td><code>'static' | 'sticky'</code></td><td>기본 static. sticky는 같은 스크롤 영역의 상단 0에 유지해요.</td></tr>
          <tr><th scope="row">headerTone</th><td><code>'solid' | 'fade'</code></td><td>기본 solid. fade는 헤더 콘텐츠 아래에 투명 그라디언트를 더해요.</td></tr>
          <tr><th scope="row">scroll</th><td><code>'document' | 'contained'</code></td><td>기본 document. contained는 화면 높이에서 AppLayout 자체가 스크롤돼요.</td></tr>
          <tr><th scope="row">hideScrollBar</th><td>boolean</td><td>기본 false. 스크롤 동작을 유지하고 페이지 스크롤바만 숨겨요. document는 문서, contained는 AppLayout 자체에 적용해요.</td></tr>
          <tr><th scope="row">className / style</th><td>표준 div 속성</td><td>최상위 요소에 적용할 추가 스타일</td></tr>
          <tr><th scope="row">ref / onScroll</th><td>표준 div 속성</td><td>최상위 요소와 이벤트. contained에서는 이 요소가 실제 스크롤 영역이에요.</td></tr>
          <tr><th scope="row">기타 div 속성</th><td>ComponentPropsWithRef&lt;'div'&gt;</td><td>id, data-*, aria-*와 이벤트 등을 전달</td></tr>
        </tbody></table>
    </div>
    <p>배경과 글자색은 공통 색상 토큰을 사용해요. 너비 제한·바깥 여백과 모달의 스크롤 잠금은 별도로 구성해요. header가 없으면 headerPosition·headerTone은 적용되지 않아요.</p>
    <p><code>--app-layout-header-height</code>는 sticky 헤더의 측정 높이를 저장하는 내부 변수예요. 직접 덮어쓰지 마세요. AppLayout 안에 별도의 스크롤 영역이나 고정 위치를 추가할 때는 해당 영역의 초점·앵커 여백을 따로 관리하세요.</p>
  </div>;
}

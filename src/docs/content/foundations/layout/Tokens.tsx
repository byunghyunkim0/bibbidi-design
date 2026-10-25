import { tokenValue } from '../../../lib/token-values';
import { layoutNumber, layoutTokens } from './layout-data';

export function Tokens() {
  const md = layoutNumber('--layout-breakpoint-md'), lg = layoutNumber('--layout-breakpoint-lg'), xl = layoutNumber('--layout-breakpoint-xl');
  return <div className="layout-doc layout-doc-stack">
    <p className="layout-doc-intro">레이아웃의 공통 값은 src/styles/tokens.css에서 관리해요. 표와 미리보기는 같은 토큰을 읽어요. React에서는 화면 전체 배경에 <a href="#/app-layout">App Layout</a>, 본문 너비에 <a href="#/page-container">Page Container</a>, 영역 배치에 <a href="#/workspace-layout">Workspace Layout</a>을 사용해요. 아래 CSS는 기준을 설명하는 예시이며, 좁은 부모 영역의 패널 전환은 Workspace Layout에서 실제 너비를 확인해 처리해요.</p>
    <div className="layout-doc-table-wrap" tabIndex={0} role="region" aria-label="레이아웃 CSS 토큰"><table className="layout-doc-table"><thead><tr><th scope="col">토큰</th><th scope="col">현재 값</th><th scope="col">용도</th></tr></thead><tbody>{layoutTokens.map(([token, description]) => <tr key={token}><th scope="row"><code>{token}</code></th><td><code>{tokenValue(token)}</code></td><td>{description}</td></tr>)}</tbody></table></div>
    <div><h3 className="layout-doc-label">컨테이너와 반응형 여백</h3><pre className="layout-doc-code"><code>{`.page-container {
  --page-margin: var(--layout-margin-mobile);
  width: calc(100% - var(--page-margin) * 2);
  max-width: var(--layout-width-content);
  min-width: 0;
  margin-inline: auto;
}

.page-container--wide { max-width: var(--layout-width-wide); }
.page-container--focus { max-width: var(--layout-width-focus); }
.page-container--auth { max-width: var(--layout-width-auth); }

@media (min-width: ${md}px) {
  .page-container { --page-margin: var(--layout-margin-tablet); }
}
@media (min-width: ${lg}px) {
  .page-container { --page-margin: var(--layout-margin-desktop); }
}`}</code></pre></div>
    <div><h3 className="layout-doc-label">넓은 체크리스트 화면의 분할</h3><p className="layout-doc-intro">카테고리와 상세가 있는 상태의 예시예요. 좁은 화면의 카테고리는 가로 탭으로, 상세는 접근성을 갖춘 별도 레이어로 구현해요.</p><pre className="layout-doc-code"><code>{`/* 분할 배치 바깥 컨테이너는 .page-container--wide */
.checklist-workspace {
  display: grid;
  min-width: 0;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--layout-gutter-mobile);
}

@media (min-width: ${lg}px) {
  .checklist-workspace {
    gap: var(--layout-gutter-desktop);
  }
  .checklist-workspace[data-detail-open='true'] {
    grid-template-columns:
      minmax(var(--layout-width-main-min), 1fr)
      var(--layout-width-detail);
  }
}

@media (min-width: ${xl}px) {
  .checklist-workspace {
    grid-template-columns:
      var(--layout-width-category) minmax(0, 1fr);
  }
  .checklist-workspace[data-detail-open='true'] {
    grid-template-columns:
      var(--layout-width-category)
      minmax(var(--layout-width-main-min), 1fr)
      var(--layout-width-detail);
  }
}`}</code></pre></div>
    <p className="layout-doc-note">CSS 미디어 쿼리 조건에는 var()를 사용할 수 없어 중단점은 숫자로 작성해요. 토큰을 바꾸면 CSS와 JavaScript의 분기도 함께 갱신하세요. 위 예시는 뷰포트 폭을 사용하는 페이지 기준이에요. 별도 사이드바 안처럼 실제 사용 가능 너비가 더 좁다면 컨테이너 쿼리나 너비 판정으로 상세를 별도 레이어로 전환하세요.</p>
  </div>;
}

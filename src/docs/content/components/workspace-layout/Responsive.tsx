import { tokenValue } from '../../../lib/token-values';

export function Responsive() {
  return <div className="workspace-layout-doc workspace-layout-doc-stack">
    <div className="workspace-layout-doc-table-wrap" tabIndex={0} role="region" aria-label="Workspace 반응형 배치">
      <table className="workspace-layout-doc-table"><thead><tr><th scope="col">조건</th><th scope="col">카테고리</th><th scope="col">열린 보조 영역</th></tr></thead>
        <tbody>
          <tr><th scope="row">md ({tokenValue('--layout-breakpoint-md')}) 미만</th><td>본문 위</td><td>별도 레이어. isMobile=true</td></tr>
          <tr><th scope="row">md 이상, lg 미만</th><td>본문 위</td><td>별도 레이어. isMobile=false</td></tr>
          <tr><th scope="row">lg ({tokenValue('--layout-breakpoint-lg')}) 이상</th><td>본문 위</td><td>본문 최소 너비를 확보하면 병렬 배치</td></tr>
          <tr><th scope="row">xl ({tokenValue('--layout-breakpoint-xl')}) 이상</th><td>카테고리와 본문 최소 너비를 확보하면 측면 배치</td><td>카테고리를 제외한 나머지 너비가 충분하면 병렬 배치</td></tr>
        </tbody></table>
    </div>
    <p>카테고리 너비는 {tokenValue('--layout-width-category')}, 보조 패널은 {tokenValue('--layout-width-detail')}, 병렬 배치할 때 본문 최소 너비는 {tokenValue('--layout-width-main-min')}이에요. 영역 간 간격까지 포함해 실제 사용 가능한 너비를 확인해요.</p>
    <p>뷰포트가 넓어도 부모가 좁으면 본문을 줄여 고정 패널을 넣지 않아요. 미리보기에서 ‘좁은 부모 영역’을 선택하면 같은 뷰포트에서 패널이 레이어로 전환되는 것을 확인할 수 있어요. 열지 않은 보조 영역에는 빈 열을 예약하지 않아요.</p>
    <p>본문과 탐색에는 고정 높이나 별도 스크롤을 만들지 않아요. 부모 크기와 창 너비의 변경을 관찰하고 배치를 갱신해요. 레이아웃 토큰은 CSS의 px 길이 값을 사용하며, 공통 tokens.css를 먼저 불러오세요.</p>
  </div>;
}

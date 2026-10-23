import { tokenValue } from '../../../lib/token-values';
import { layoutAt, layoutNumber } from './layout-data';

export function Responsive() {
  const md = layoutNumber('--layout-breakpoint-md'), lg = layoutNumber('--layout-breakpoint-lg'), xl = layoutNumber('--layout-breakpoint-xl');
  const rows = [
    ['Mobile', `0–${md - 1}px`, layoutAt(md - 1), '1열 본문과 하단 탐색. 짧은 변경은 Bottom Sheet, 긴 작성은 전체 화면으로 열어요.'],
    ['Tablet', `${md}–${lg - 1}px`, layoutAt(md), '본문을 우선하고 상세는 겹쳐 열어요. 카테고리는 가로 탭으로 보여줘요.'],
    ['Desktop', `${lg}–${xl - 1}px`, layoutAt(lg), '목록·달력과 보조 영역을 나란히 두고 카테고리는 가로 탭으로 유지해요.'],
    ['Wide desktop', `${xl}px 이상`, layoutAt(xl), '카테고리·목록·상세 3열을 허용해요. 전체 컨테이너는 wide 최대 너비를 유지해요.'],
  ] as const;
  return <div className="layout-doc layout-doc-stack">
    <p className="layout-doc-intro">작은 화면의 정보 순서를 먼저 정하고, 넓어질 때 관련 영역을 나란히 배치해요. 중단점에서는 크기뿐 아니라 탐색 방식과 상세를 여는 방식도 바뀌어요.</p>
    <div className="layout-doc-table-wrap" tabIndex={0} role="region" aria-label="반응형 중단점"><table className="layout-doc-table"><thead><tr><th scope="col">구간</th><th scope="col">뷰포트</th><th scope="col">컬럼</th><th scope="col">여백 / 간격</th><th scope="col">배치</th></tr></thead><tbody>{rows.map(([name, range, config, detail]) => <tr key={name}><th scope="row">{name}</th><td>{range}</td><td>{config.columns}</td><td>{config.margin}px / {config.gutter}px</td><td>{detail}</td></tr>)}</tbody></table></div>
    <ul className="layout-doc-guidelines">
      <li><strong>태블릿에서는 본문을 넓게 남겨요.</strong><p>모바일 기준을 넘었다고 곧바로 고정 사이드 패널을 넣지 않아요. 목록과 상세를 동시에 좁히는 대신, 선택한 항목은 오버레이 패널로 열어요.</p></li>
      <li><strong>패널을 고정할 때는 남은 너비를 확인해요.</strong><p>{lg}px 이상이면서 본문에 {tokenValue('--layout-width-main-min')} 이상을 확보할 때 상세 패널 {tokenValue('--layout-width-detail')}을 나란히 배치해요. 카테고리 {tokenValue('--layout-width-category')}까지 포함한 3열은 {xl}px 이상에서 적용해요.</p></li>
      <li><strong>고정 영역이 콘텐츠를 덮지 않게 해요.</strong><p>하단 탐색·저장 버튼의 높이와 안전 영역만큼 본문 하단 공간을 확보해요. 상단 바·탭의 고정 위치도 겹치지 않게 정하고, 한 영역의 스크롤을 여러 부모에 중복해서 만들지 않아요.</p></li>
    </ul>
    <p className="layout-doc-note">이 구간은 Bibbidi의 신규·개편 화면 기준이에요. 기존 서비스에는 서로 다른 중단점이 있으므로 CSS와 JavaScript의 분기, 화면 전환 동작을 함께 맞춰 적용하세요.</p>
  </div>;
}

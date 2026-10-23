import { tokenValue } from '../../../lib/token-values';
import { layoutNumber } from './layout-data';

export function Grid() {
  return <div className="layout-doc layout-doc-stack">
    <p className="layout-doc-intro">화면 바깥의 Margin, 영역 사이의 Gutter, 정렬의 기준인 Column으로 그리드를 구성해요. 컨테이너 너비는 좌우 바깥 여백을 제외한 영역이며, 지정한 최대 너비를 넘지 않아요.</p>
    <figure className="layout-doc-grid-figure"><div className="layout-doc-grid-anatomy" role="img" aria-label="양쪽 Margin 사이에 Column이 있고 Column 사이에 Gutter가 있는 구조"><span className="layout-doc-margin-label">M</span><div>{Array.from({ length: layoutNumber('--layout-columns-desktop') }, (_, i) => <span key={i}>{i + 1}</span>)}</div><span className="layout-doc-margin-label">M</span></div><figcaption>Margin · Column · Gutter</figcaption></figure>
    <div className="layout-doc-table-wrap" tabIndex={0} role="region" aria-label="그리드 구성 요소"><table className="layout-doc-table"><thead><tr><th scope="col">요소</th><th scope="col">역할</th><th scope="col">Bibbidi 기준</th></tr></thead><tbody>
      <tr><th scope="row">Margin</th><td>화면 끝과 컨테이너 사이 최소 여백</td><td>모바일 {tokenValue('--layout-margin-mobile')} · 태블릿 {tokenValue('--layout-margin-tablet')} · 데스크톱 {tokenValue('--layout-margin-desktop')}</td></tr>
      <tr><th scope="row">Gutter</th><td>컬럼 또는 나란한 영역 사이 간격</td><td>모바일 {tokenValue('--layout-gutter-mobile')} · 그 외 {tokenValue('--layout-gutter-desktop')}</td></tr>
      <tr><th scope="row">Column</th><td>여러 영역의 시작점·끝점을 맞추는 설계 기준</td><td>모바일 {tokenValue('--layout-columns-mobile')} · 태블릿 {tokenValue('--layout-columns-tablet')} · 데스크톱 {tokenValue('--layout-columns-desktop')}</td></tr>
      <tr><th scope="row">Span / Offset</th><td>차지하는 컬럼 수 / 앞에서 비우는 컬럼 수</td><td>데스크톱의 12컬럼 중 8컬럼을 사용하고 양옆 2컬럼을 비워 집중 영역을 만들 수 있어요.</td></tr>
    </tbody></table></div>
    <p className="layout-doc-note">카테고리와 상세 패널은 고정 너비, 본문은 남은 너비를 사용하는 배치를 함께 쓸 수 있어요. 본문의 최소 너비를 확보하지 못하면 그리드를 억지로 유지하지 않고 반응형 규칙으로 전환해요.</p>
  </div>;
}

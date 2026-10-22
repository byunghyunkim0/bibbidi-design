import { Badge } from '../../../../components/badge';
import { sizes } from './badge-data';

export function Sizes() {
  return (
    <div className="badge-doc">
      <p className="badge-doc-intro">밀도가 높은 목록에는 <code>xsmall</code>과 <code>small</code>, 독립적으로 강조하는 상태에는 <code>medium</code>과 <code>large</code>를 사용해요. 기본값은 <code>small</code>이에요.</p>
      <div className="badge-doc-size-row">
        {sizes.map((size) => <div key={size}><Badge size={size}>추천</Badge><code>{size}</code></div>)}
      </div>
      <p className="badge-doc-note">xsmall·small은 T7, medium·large는 T6의 medium 굵기를 사용해요. 고정 높이를 두지 않아 글자 크기가 커지거나 문구가 길어지면 배지도 함께 늘어나요.</p>
    </div>
  );
}

import { Badge } from '../../../../components/badge';
import { colors, variants } from './badge-data';

export function Appearance() {
  return (
    <div className="badge-doc">
      <p className="badge-doc-intro"><code>fill</code>은 중요한 상태를 강조하고, <code>weak</code>은 목록이나 카드에서 상태를 차분하게 보여줘요. 기본값은 골드 계열의 <code>primary</code>와 <code>weak</code>이에요.</p>
      <div className="badge-doc-variants">
        {variants.map((variant) => (
          <div className="badge-doc-card" key={variant}>
            <h3>{variant}</h3>
            <div className="badge-doc-color-grid">
              {colors.map(({ value, label, description }) => (
                <div className="badge-doc-color-sample" key={value}>
                  <Badge color={value} variant={variant}>{label}</Badge>
                  <span className="badge-doc-color-meta"><code>{value}</code><small>{description}</small></span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="badge-doc-note">글자와 배경은 공통 색상 토큰을 사용해요. informative는 작은 글자의 대비를 위해 기존 파랑에 Ink를 20% 섞어요. warning의 약한 배경은 골드 계열을 공유하고, 주황 문구로 주의를 구분해요.</p>
    </div>
  );
}

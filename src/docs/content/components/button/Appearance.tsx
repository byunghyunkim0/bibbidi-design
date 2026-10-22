import { Button } from '../../../../components/button';
import type { ButtonColor, ButtonVariant } from '../../../../components/button';

const colors: ButtonColor[] = ['primary', 'dark', 'danger', 'light'];
const variants: ButtonVariant[] = ['fill', 'weak'];

export function Appearance() {
  return (
    <div className="button-doc">
      <p className="button-doc-intro"><code>fill</code>은 중요한 행동을 강조하고, <code>weak</code>은 보조 행동을 차분하게 보여줘요. 기본 색상은 Bibbidi의 골드예요.</p>
      <div className="button-doc-variants">
        {variants.map((variant) => (
          <div className="button-doc-card" key={variant}>
            <h3>{variant}</h3>
            <div className="button-doc-color-grid">
              {colors.map((color) => (
                <div className={color === 'light' ? 'button-doc-color-sample button-doc-on-dark' : 'button-doc-color-sample'} key={color}>
                  <Button variant={variant} color={color} size="medium">{color === 'primary' ? '계속하기' : color === 'dark' ? '확인하기' : color === 'danger' ? '삭제하기' : '자세히 보기'}</Button>
                  <span>{color}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

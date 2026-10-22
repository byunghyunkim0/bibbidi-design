import { Button } from '../../../../components/button';
import type { ButtonSize } from '../../../../components/button';

const sizes: ButtonSize[] = ['small', 'medium', 'large', 'xlarge'];

export function Sizes() {
  return (
    <div className="button-doc">
      <p className="button-doc-intro">짧은 보조 행동부터 화면의 주요 행동까지 네 가지 크기를 사용해요. 기본값은 <code>xlarge</code>예요. 글자가 커지거나 여러 줄이 되면 버튼 높이도 늘어나요.</p>
      <div className="button-doc-size-row">
        {sizes.map((size) => <div key={size}><Button size={size}>확인하기</Button><code>{size}</code></div>)}
      </div>
    </div>
  );
}

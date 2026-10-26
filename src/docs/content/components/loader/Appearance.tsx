import { Loader } from '../../../../components/loader';
import { types } from './loader-data';

export function Appearance() {
  return (
    <div className="loader-doc">
      <p className="loader-doc-intro">기본 <code>primary</code>는 브랜드 Gold, <code>dark</code>는 Ink 계열, <code>light</code>는 흰색을 사용해요. light는 어두운 배경에 배치하고, 밝은 배경에서 더 또렷하게 구분해야 할 때는 dark를 선택해요. primary의 레이블은 읽기 쉽도록 중립 전경색을 사용해요.</p>
      <div className="loader-doc-samples">
        {types.map((type) => <div className="loader-doc-sample" data-dark={type === 'light' || undefined} key={type}><Loader type={type} label="불러오는 중이에요" /><code>{type}</code></div>)}
      </div>
      <pre className="loader-doc-code"><code>{`<Loader type="primary" />\n<Loader type="dark" />\n<div style={{ background: 'var(--color-palette-ink)', padding: 24 }}>\n  <Loader type="light" label="불러오는 중이에요" />\n</div>`}</code></pre>
    </div>
  );
}

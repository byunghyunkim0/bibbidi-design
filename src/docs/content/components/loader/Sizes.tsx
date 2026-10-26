import { Loader } from '../../../../components/loader';
import { sizes } from './loader-data';

export function Sizes() {
  return (
    <div className="loader-doc">
      <p className="loader-doc-intro"><code>size</code>는 <code>small</code>, <code>medium</code>, <code>large</code>를 지원하며 기본값은 <code>medium</code>이에요. 작은 영역에는 small, 카드나 콘텐츠 영역에는 medium, 넓은 대기 화면에는 large를 사용해요.</p>
      <div className="loader-doc-samples">
        {sizes.map((size) => <div className="loader-doc-sample" key={size}><Loader size={size} /><code>{size}</code></div>)}
      </div>
      <pre className="loader-doc-code"><code>{`<Loader size="small" />\n<Loader size="medium" />\n<Loader size="large" />`}</code></pre>
    </div>
  );
}

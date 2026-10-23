import { ProgressBar } from '../../../../components/progress-bar';
import { sizes } from './progress-bar-data';

export function Sizes() {
  return (
    <div className="progress-bar-doc">
      <p className="progress-bar-doc-intro"><code>light</code>는 얇은 보조 표시, 기본값인 <code>normal</code>은 일반적인 진행 표시, <code>bold</code>는 진행률을 강조하는 영역에 사용해요. 높이는 각각 4px, 8px, 12px이에요.</p>
      <div className="progress-bar-doc-stack">{sizes.map((size) => <div key={size}><h3 className="progress-bar-doc-label">{size}</h3><ProgressBar progress={0.6} size={size} aria-label={`${size} 크기 예제`} /></div>)}</div>
      <pre className="progress-bar-doc-code"><code>{`<ProgressBar progress={0.6} size="light" aria-label="사진 업로드" />
<ProgressBar progress={0.6} size="normal" aria-label="결혼 준비" />
<ProgressBar progress={0.6} size="bold" aria-label="준비 항목 완료율" />`}</code></pre>
    </div>
  );
}

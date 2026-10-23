import { ProgressBar } from '../../../../components/progress-bar';
import { colors } from './progress-bar-data';

export function Colors() {
  return (
    <div className="progress-bar-doc">
      <p className="progress-bar-doc-intro">기본 채움은 Bibbidi의 Gold, 트랙은 중립 배경 토큰을 사용해요. 강조가 필요하면 Ink, 완료 상태를 구분하려면 Positive를 사용할 수 있어요. <code>color</code>에는 CSS 색상 값을 전달하며, 프로젝트 토큰을 우선 사용해요.</p>
      <div className="progress-bar-doc-stack">{colors.map(({ label, value, token }, index) => <div key={token}><div className="progress-bar-doc-row"><span>{label}</span><code>{token}</code></div><ProgressBar progress={index === 2 ? 1 : 0.6} color={value} aria-label={`${label} 색상 예제`} /></div>)}</div>
      <pre className="progress-bar-doc-code"><code>{`<ProgressBar progress={0.6} aria-label="결혼 준비" />
<ProgressBar progress={0.6} color="var(--color-fg-neutral)" aria-label="사진 업로드" />
<ProgressBar progress={1} color="var(--color-fg-positive)" aria-label="업로드 완료" />`}</code></pre>
    </div>
  );
}

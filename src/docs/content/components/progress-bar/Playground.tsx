import { useState } from 'react';
import { ProgressBar, type ProgressBarSize } from '../../../../components/progress-bar';
import { Preview } from '../../../components/Preview';
import { colors, sizes } from './progress-bar-data';

export function Playground() {
  const [percent, setPercent] = useState(60);
  const [size, setSize] = useState<ProgressBarSize>('normal');
  const [color, setColor] = useState<string>(colors[0].value);
  const [animate, setAnimate] = useState(true);

  return (
    <div className="progress-bar-doc">
      <Preview title="Progress Bar" caption="진행률과 옵션을 바꿔보세요" status={`${percent}%`}>
        <div className="progress-bar-doc-playground">
          <div className="progress-bar-doc-card">
            <span className="progress-bar-doc-eyebrow">OUR WEDDING</span>
            <div className="progress-bar-doc-summary"><strong>차근차근 준비하고 있어요</strong><span>{percent}%</span></div>
            <ProgressBar progress={percent / 100} size={size} color={color} animate={animate} aria-label="결혼 준비 진행률" />
            <p>우리의 속도로, 하나씩 채워가요.</p>
          </div>
        </div>
      </Preview>
      <div className="progress-bar-doc-controls">
        <label>진행률 · {percent}%<input type="range" min={0} max={100} step={5} value={percent} onChange={(event) => setPercent(Number(event.target.value))} /></label>
        <label>크기<select value={size} onChange={(event) => setSize(event.target.value as ProgressBarSize)}>{sizes.map((value) => <option key={value}>{value}</option>)}</select></label>
        <label>색상<select value={color} onChange={(event) => setColor(event.target.value)}>{colors.map(({ label, value }) => <option key={value} value={value}>{label}</option>)}</select></label>
        <label className="progress-bar-doc-check"><input type="checkbox" checked={animate} onChange={(event) => setAnimate(event.target.checked)} />애니메이션</label>
      </div>
      <pre className="progress-bar-doc-code"><code>{`<ProgressBar
  progress={${percent / 100}}
  size="${size}"${color === colors[0].value ? '' : `\n  color="${color}"`}${animate ? '\n  animate' : ''}
  aria-label="결혼 준비 진행률"
/>`}</code></pre>
    </div>
  );
}

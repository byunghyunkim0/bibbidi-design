const props = [
  ['progress', 'number', '필수', '0~1의 완료 비율. 범위를 벗어나면 0 또는 1로 제한하고, NaN·Infinity 등 유한하지 않은 값은 0으로 처리해요.'],
  ['size', "'light' | 'normal' | 'bold'", "'normal'", '막대 높이. light 4px / normal 8px / bold 12px'],
  ['color', 'string', 'var(--color-bg-brand-solid)', '채움에 적용할 CSS 색상. 트랙은 --color-bg-neutral-weak를 사용해요.'],
  ['animate', 'boolean', 'false', '값 변경 시 300ms 전환. 동작 줄이기 설정에서는 전환을 끄며, 첫 표시에는 시작 애니메이션을 넣지 않아요.'],
  ['aria-label / aria-labelledby', 'string', '—', '진행 중인 작업의 이름. 둘 중 하나를 제공하세요.'],
  ['aria-valuetext', 'string', '—', '현재 값을 설명하는 문구. 예: 총 10개 중 6개 완료'],
  ['className / style', 'string / CSSProperties', '—', '루트 div에 적용하는 스타일. 기본 너비는 부모의 100%예요.'],
  ['ref', 'Ref<HTMLDivElement>', '—', '루트 div 요소 참조'],
];

export function Api() {
  return (
    <div className="progress-bar-doc">
      <p className="progress-bar-doc-intro">루트 <code>div</code>에 표준 HTML 속성을 전달할 수 있어요. <code>children</code>은 받지 않으며, 역할과 진행 값은 컴포넌트가 관리해요. <code>progress=0.6</code>이면 접근성 값은 <code>aria-valuenow=60</code>으로 제공해요.</p>
      <pre className="progress-bar-doc-code"><code>{`import { ProgressBar } from './components/progress-bar';
import type { ProgressBarProps, ProgressBarSize } from './components/progress-bar';

<ProgressBar
  progress={0.6}
  size="normal"
  animate
  aria-label="결혼 준비 진행률"
  aria-valuetext="총 10개 중 6개 완료"
/>`}</code></pre>
      <div className="progress-bar-doc-table-wrap" tabIndex={0} role="region" aria-label="ProgressBar 속성 표">
        <table className="progress-bar-doc-table">
          <thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
          <tbody>{props.map(([name, type, defaultValue, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{defaultValue}</code></td><td>{description}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="progress-bar-doc-note">공개 타입: ProgressBarProps, ProgressBarSize. role, aria-valuemin, aria-valuemax, aria-valuenow는 직접 지정하지 않아요. 진행률을 알 수 없는 상태는 지원하지 않아요.</p>
    </div>
  );
}

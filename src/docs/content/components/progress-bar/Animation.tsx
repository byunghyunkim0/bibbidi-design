import { useState } from 'react';
import { Button } from '../../../../components/button';
import { ProgressBar } from '../../../../components/progress-bar';

export function Animation() {
  const [completed, setCompleted] = useState(3);

  return (
    <div className="progress-bar-doc">
      <p className="progress-bar-doc-intro"><code>animate</code>를 켜면 값이 바뀔 때 300ms 동안 부드럽게 이어져요. 기본값은 <code>false</code>예요. 시스템의 동작 줄이기 설정에서는 즉시 갱신해요.</p>
      <div className="progress-bar-doc-example">
        <div className="progress-bar-doc-row"><strong>결혼 준비 체크리스트</strong><span>{completed}/10개 완료</span></div>
        <ProgressBar progress={completed / 10} size="bold" animate aria-label="체크리스트 완료율" aria-valuetext={`총 10개 중 ${completed}개 완료`} />
        <div className="progress-bar-doc-actions">
          <Button size="small" onClick={() => setCompleted((value) => value + 1)} disabled={completed === 10}>하나 더 완료</Button>
          <Button size="small" color="dark" variant="weak" onClick={() => setCompleted(0)} disabled={completed === 0}>초기화</Button>
        </div>
      </div>
      <pre className="progress-bar-doc-code"><code>{`const [completed, setCompleted] = useState(3);

<ProgressBar progress={completed / 10} size="bold" animate aria-label="체크리스트 완료율" />
<Button onClick={() => setCompleted((value) => Math.min(10, value + 1))}>
  하나 더 완료
</Button>`}</code></pre>
    </div>
  );
}

import { ProgressBar } from '../../../../components/progress-bar';

export function Usage() {
  return (
    <div className="progress-bar-doc">
      <p className="progress-bar-doc-intro"><code>progress</code>에 0부터 1 사이의 비율을 전달해요. 0은 시작 전, 0.5는 절반, 1은 완료예요. 막대는 부모 너비를 채우며, 설명과 수치는 바깥에 함께 배치해요.</p>
      <div className="progress-bar-doc-stack">
        {[0, 0.5, 1].map((progress) => <div key={progress}><div className="progress-bar-doc-row"><span>{progress === 0 ? '시작 전' : progress === 1 ? '완료' : '진행 중'}</span><span>{progress * 100}%</span></div><ProgressBar progress={progress} aria-label={`${progress * 100}% 진행도 예제`} /></div>)}
      </div>
      <pre className="progress-bar-doc-code"><code>{`const completed = 6;
const total = 10;
const progress = total > 0 ? completed / total : 0;

<p id="preparation-label">결혼 준비 · {completed}/{total}개 완료</p>
<ProgressBar
  progress={progress}
  aria-labelledby="preparation-label"
  aria-valuetext={\`총 \${total}개 중 \${completed}개 완료\`}
/>`}</code></pre>
    </div>
  );
}

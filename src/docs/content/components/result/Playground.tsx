import { useState } from 'react';
import { Result } from '../../../../components/result';
import { Preview } from '../../../components/Preview';
import { ResultFigure, scenarios, type Scenario } from './examples';

export function Playground() {
  const [scenario, setScenario] = useState<Scenario>('success');
  const [figure, setFigure] = useState(true);
  const [description, setDescription] = useState(true);
  const [button, setButton] = useState(true);
  const [feedback, setFeedback] = useState('');
  const current = scenarios[scenario];

  return <div className="result-doc">
    <Preview title="Result" caption="상황과 구성 요소를 바꾸고 버튼을 눌러보세요" status={current.label}>
      <div className="result-doc-playground">
        <Result headingLevel={3} title={current.title}
          figure={figure ? <ResultFigure scenario={scenario} /> : undefined}
          description={description ? current.description : undefined}
          button={button ? <Result.Button onClick={() => setFeedback(current.response)}>{current.action}</Result.Button> : undefined} />
      </div>
    </Preview>
    <div className="result-doc-controls">
      <label>상황<select value={scenario} onChange={(event) => { setScenario(event.target.value as Scenario); setFeedback(''); }}>
        {Object.entries(scenarios).map(([value, { label }]) => <option key={value} value={value}>{label}</option>)}
      </select></label>
      <label className="result-doc-check"><input type="checkbox" checked={figure} onChange={(event) => setFigure(event.target.checked)} />시각 요소</label>
      <label className="result-doc-check"><input type="checkbox" checked={description} onChange={(event) => setDescription(event.target.checked)} />설명</label>
      <label className="result-doc-check"><input type="checkbox" checked={button} onChange={(event) => setButton(event.target.checked)} />버튼</label>
    </div>
    <p className="result-doc-feedback" role="status">{feedback}</p>
    <pre className="result-doc-code"><code>{`<Result
  headingLevel={3}${figure ? `\n  figure={<${{ success: 'CalendarCheck', error: 'WifiOff', empty: 'Heart', noResults: 'Search' }[scenario]} size={60} />}` : ''}
  title="${current.title}"${description ? `\n  description={${JSON.stringify(current.description)}}` : ''}${button ? `\n  button={\n    <Result.Button onClick={handleAction}>${current.action}</Result.Button>\n  }` : ''}
/>`}</code></pre>
    <p className="result-doc-note">미리보기의 이동 버튼은 실행 결과만 알려줘요. 실제 화면에서는 onClick에 페이지 이동이나 재조회 함수를 연결하세요. 상황은 콘텐츠 조합 예시이며 별도의 variant 속성은 없어요.</p>
  </div>;
}

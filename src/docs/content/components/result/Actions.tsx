import { useEffect, useRef, useState } from 'react';
import { Result } from '../../../../components/result';
import { Button } from '../../../../components/button';
import { Preview } from '../../../components/Preview';
import { ResultFigure } from './examples';

export function Actions() {
  const [recovered, setRecovered] = useState(false);
  const resultRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (recovered) resultRef.current?.focus();
  }, [recovered]);
  return <div className="result-doc">
    <p className="result-doc-intro"><code>button</code>에 <code>Result.Button</code>을 넣고 다음 행동을 연결해요. “확인”보다 “다시 시도하기”, “신청 내역 보기”처럼 누른 뒤 일어나는 일을 적어요. 재시도할 수 없는 상황에서는 가능한 다른 경로를 안내하세요.</p>
    <Preview title="Retry" caption="재시도 버튼을 누르면 완료 상태로 전환돼요">
      <div className="result-doc-example">
        <Result ref={resultRef} tabIndex={-1} headingLevel={3} figure={<ResultFigure scenario={recovered ? 'success' : 'error'} />}
          title={recovered ? '준비 목록을 불러왔어요' : '준비 목록을 불러오지 못했어요'}
          description={recovered ? '이어서 두 사람의 준비 항목을 확인해 보세요.' : '일시적인 연결 문제가 있어요. 다시 시도해 주세요.'}
          button={!recovered ? <Result.Button onClick={() => setRecovered(true)}>다시 시도하기</Result.Button> : undefined} />
      </div>
    </Preview>
    <div className="result-doc-demo-actions"><Button size="small" color="dark" variant="weak" onClick={() => setRecovered(false)} disabled={!recovered}>예제 초기화</Button><span>{recovered ? '재시도를 완료했어요.' : ''}</span></div>
    <pre className="result-doc-code"><code>{`<Result
  title="준비 목록을 불러오지 못했어요"
  description="일시적인 연결 문제가 있어요. 다시 시도해 주세요."
  button={
    <Result.Button onClick={retry} loading={isRetrying}>
      다시 시도하기
    </Result.Button>
  }
/>`}</code></pre>
    <p className="result-doc-note">Result.Button은 기존 Button을 재사용해요. 기본값은 medium · dark · weak이며, 주요 다음 단계에는 color="primary" variant="fill"을 선택할 수 있어요. 비동기 처리 중에는 loading으로 중복 실행을 막아요. 화면 이동을 링크로 제공하려면 button 슬롯에 실제 a 요소를 넣을 수 있어요.</p>
  </div>;
}

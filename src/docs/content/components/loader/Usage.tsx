import { useState } from 'react';
import { Loader } from '../../../../components/loader';
import { Button } from '../../../../components/button';

export function Usage() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="loader-doc">
      <p className="loader-doc-intro"><code>label</code>로 진행 중인 작업을 설명해요. 줄바꿈 문자(<code>\n</code>)를 넣으면 여러 줄로 표시돼요. 실제 요청의 대기 상태에 맞춰 Loader를 표시하고, 응답을 받으면 결과로 교체해요.</p>
      <div className="loader-doc-example">
        <div className="loader-doc-result" aria-busy={loading} aria-label="웨딩 일정">
          {loading ? <Loader label={'웨딩 일정을\n불러오고 있어요'} /> : <p>웨딩 일정을 불러왔어요.</p>}
        </div>
        <Button size="small" color="dark" variant="weak" onClick={() => setLoading(!loading)}>{loading ? '완료 상태 보기' : '로딩 상태 보기'}</Button>
      </div>
      <p className="loader-doc-note">위 버튼은 대기·완료 화면을 비교하는 예제예요. 제품에서는 요청의 실제 상태와 연결하세요.</p>
      <pre className="loader-doc-code"><code>{`<section aria-label="웨딩 일정" aria-busy={isLoading}>\n  {isLoading ? (\n    <Loader label={'웨딩 일정을\\n불러오고 있어요'} />\n  ) : (\n    <WeddingSchedule />\n  )}\n</section>`}</code></pre>
    </div>
  );
}

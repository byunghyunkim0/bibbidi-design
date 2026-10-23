import { useState } from 'react';
import { Accordion } from '../../../../components/accordion';
import { Button } from '../../../../components/button';

export function Expansion() {
  const [value, setValue] = useState<string[]>(['schedule']);
  return <div className="accordion-doc accordion-doc-stack">
    <p className="accordion-doc-intro">기본은 single로 한 항목씩 펼쳐요. 열린 제목을 다시 누르면 모두 접을 수 있어요. multiple에서는 각 항목을 독립적으로 펼치므로 내용을 나란히 확인할 수 있어요. 초기값이 없으면 모두 접힌 상태로 시작해요.</p>
    <div className="accordion-doc-comparison">
      <div><h3 className="accordion-doc-label">single · 한 항목에 집중</h3><Accordion headingLevel={4} defaultValue={['schedule']} aria-label="단일 펼침 예시">
        <Accordion.Item value="schedule" title="일정"><p>다른 항목을 펼치면 이 항목은 접혀요.</p></Accordion.Item>
        <Accordion.Item value="budget" title="예산"><p>좁은 영역에서 하나씩 확인할 때 사용해요.</p></Accordion.Item>
      </Accordion></div>
      <div><h3 className="accordion-doc-label">multiple · 함께 확인</h3><Accordion headingLevel={4} type="multiple" defaultValue={['schedule', 'budget']} aria-label="다중 펼침 예시">
        <Accordion.Item value="schedule" title="일정"><p>다른 항목을 펼쳐도 열린 상태를 유지해요.</p></Accordion.Item>
        <Accordion.Item value="budget" title="예산"><p>FAQ나 서로 비교할 정보에 사용해요.</p></Accordion.Item>
      </Accordion></div>
    </div>
    <div>
      <h3 className="accordion-doc-label">외부에서 펼침 상태 관리하기</h3>
      <div className="accordion-doc-actions"><Button size="small" variant="weak" color="dark" onClick={() => setValue(['schedule', 'budget'])}>모두 펼치기</Button><Button size="small" variant="weak" color="dark" onClick={() => setValue([])}>모두 접기</Button></div>
      <Accordion headingLevel={4} type="multiple" value={value} onValueChange={setValue} aria-label="외부 제어 예시">
        <Accordion.Item value="schedule" title="일정 확인"><p>value와 onValueChange로 펼친 항목을 관리해요.</p></Accordion.Item>
        <Accordion.Item value="budget" title="예산 확인"><p>외부 버튼으로도 상태를 바꿀 수 있어요.</p></Accordion.Item>
      </Accordion>
      <pre className="accordion-doc-code"><code>{`const [value, setValue] = useState<string[]>(['schedule']);

<Accordion type="multiple" value={value} onValueChange={setValue}>
  <Accordion.Item value="schedule" title="일정 확인">
    <p>예식 일정을 확인해요.</p>
  </Accordion.Item>
  <Accordion.Item value="budget" title="예산 확인">
    <p>준비 예산을 확인해요.</p>
  </Accordion.Item>
</Accordion>`}</code></pre>
    </div>
    <p className="accordion-doc-note">두 방식 모두 value는 항목 식별자의 배열이에요. single에서는 첫 번째 값만 사용하고, multiple에서 single로 전환할 때는 부모 상태도 한 값으로 정리하세요. 펼칠 때 초점과 스크롤을 자동으로 옮기지 않아요.</p>
  </div>;
}

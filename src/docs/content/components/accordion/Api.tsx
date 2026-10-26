const rootProps = [
  ['children', 'ReactNode', '필수', 'Accordion.Item 목록'],
  ['type', "'single' | 'multiple'", "'single'", '한 개 또는 여러 개의 항목을 펼쳐요. 열린 항목을 다시 누르면 접혀요.'],
  ['value', 'string[]', '—', '외부에서 제어하는 펼친 항목의 value 배열. single에서는 첫 값만 사용해요.'],
  ['defaultValue', 'string[]', '[]', '비제어 방식의 초기 펼침 값. 이후 변경은 반영하지 않아요.'],
  ['onValueChange', '(value: string[]) => void', '—', '트리거 조작으로 바뀔 다음 배열. 외부 제어 시 value를 갱신하세요.'],
  ['variant', "'inline' | 'separated'", "'inline'", '구분선으로 이어진 목록 또는 간격이 있는 개별 박스'],
  ['size', "'medium' | 'large'", "'medium'", '제목·본문 토큰, 여백과 아이콘 크기'],
  ['highlight', 'boolean', 'true', 'false이면 펼침·호버·누름 배경을 표시하지 않아요. 키보드 포커스 표시는 유지해요.'],
  ['headingLevel', '2 | 3 | 4 | 5 | 6', '3', '각 항목 제목의 HTML heading 수준'],
  ['disabled', 'boolean', 'false', '모든 트리거 조작을 막아요. 펼침 값은 유지해요.'],
  ['className / style / ref', 'div 속성', '—', '그룹 컨테이너에 적용해요. aria-label 등 div 속성도 전달해요.'],
];
const itemProps = [
  ['value', 'string', '필수', '그룹 안에서 유일하고 변경되지 않는 식별자'],
  ['title', 'string', '필수', '접힌 상태에서도 표시하는 제목이자 버튼의 접근성 이름'],
  ['description', 'string', '—', '제목 아래 표시하고 aria-describedby로 연결하는 보충 설명'],
  ['prefix', 'ReactNode', '—', '장식용 아이콘이나 커스텀 요소. 접근성 트리에서 숨기며 상호작용 요소는 넣지 않아요.'],
  ['children', 'ReactNode', '—', '상세 패널. 접혀도 DOM과 내부 상태를 유지하고 hidden으로 숨겨요.'],
  ['disabled', 'boolean', 'false', '이 항목의 트리거만 비활성화해요. 패널 내부 조작에는 영향을 주지 않아요.'],
  ['className / style / ref', 'div 속성', '—', '트리거와 패널을 감싸는 항목 div에 적용해요.'],
];

function PropsTable({ title, rows }: { title: string; rows: string[][] }) {
  return <div><h3 className="accordion-doc-label">{title}</h3>
    <div className="accordion-doc-table-wrap" role="region" aria-label={`${title} 속성 표`} tabIndex={0}>
      <table className="accordion-doc-table"><thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
        <tbody>{rows.map(([name, type, fallback, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{fallback}</code></td><td>{description}</td></tr>)}</tbody>
      </table>
    </div>
  </div>;
}

export function Api() {
  return <div className="accordion-doc accordion-doc-stack">
    <p className="accordion-doc-intro">Accordion과 Accordion.Item을 조합해요. 패널마다 고유 ID를 생성하고 제목 버튼과 연결해요. 기본값은 비제어 방식이며, value를 전달하면 부모에서 상태를 관리해요.</p>
    <pre className="accordion-doc-code"><code>{`import { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { Accordion } from './components/accordion';
import type { AccordionProps, AccordionItemProps,
  AccordionSize, AccordionVariant, AccordionType,
  AccordionHeadingLevel } from './components/accordion';

function PreparationGuide() {
  const [value, setValue] = useState<string[]>([]);
  return (
    <Accordion type="multiple" variant="separated" size="medium"
      value={value} onValueChange={setValue}
      headingLevel={3} aria-label="예식 준비 안내">
      <Accordion.Item value="schedule" title="예식 일정"
        description="희망 날짜를 먼저 정해요" prefix={<CalendarDays />}>
        <p>후보 날짜와 양가 일정을 함께 확인하세요.</p>
      </Accordion.Item>
      <Accordion.Item value="budget" title="준비 예산">
        <p>전체 예산을 정한 뒤 항목별로 나눠보세요.</p>
      </Accordion.Item>
    </Accordion>
  );
}`}</code></pre>
    <PropsTable title="AccordionProps" rows={rootProps} />
    <PropsTable title="AccordionItemProps" rows={itemProps} />
    <PropsTable title="AccordionPrimitive" rows={[
      ['Root', 'AccordionPrimitiveRootProps', '—', 'type, value, defaultValue, onValueChange, headingLevel, disabled와 div 속성. size·variant·highlight 등 외형 속성은 없어요.'],
      ['Item', 'AccordionPrimitiveItemProps', '—', 'value, disabled와 div 속성. title·description·prefix 대신 하위 요소를 직접 조합해요.'],
      ['Header', 'AccordionPrimitiveHeaderProps', '—', 'Root의 headingLevel로 제목 요소를 만들어요. children에는 Trigger만 넣으세요.'],
      ['Trigger', 'AccordionPrimitiveTriggerProps', '—', '일반 button 속성과 ref를 제공해요. id·type·disabled·aria-expanded·aria-controls는 기본 요소가 관리해요. disabled는 Root나 Item에 지정하세요.'],
      ['Content', 'AccordionPrimitiveContentProps', '—', '일반 div 속성과 ref를 제공해요. id·hidden과 접힌 상태의 display는 기본 요소가 관리하고 aria-labelledby는 Trigger에 기본 연결해요.'],
    ]} />
    <p className="accordion-doc-note">그룹과 항목의 aria-disabled="true"도 disabled처럼 처리해요. ref는 각 div를 참조해요. 제어·비제어 방식은 사용 도중 전환하지 마세요. 프로그램에서 value를 바꾸는 경우 onValueChange는 호출하지 않아요. 숨긴 패널의 컴포넌트는 마운트를 유지하므로 데이터 요청이나 부수 효과는 사용처에서 관리하세요.</p>
  </div>;
}

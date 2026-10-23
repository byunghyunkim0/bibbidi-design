import { useState } from 'react';
import { CalendarDays, ClipboardList, Heart } from 'lucide-react';
import { Accordion } from '../../../../components/accordion';
import type { AccordionSize, AccordionType, AccordionVariant } from '../../../../components/accordion';
import { Preview } from '../../../components/Preview';

export function Playground() {
  const [type, setType] = useState<AccordionType>('single');
  const [variant, setVariant] = useState<AccordionVariant>('inline');
  const [size, setSize] = useState<AccordionSize>('medium');
  const [prefix, setPrefix] = useState(false);
  const [description, setDescription] = useState(false);
  const [highlight, setHighlight] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [value, setValue] = useState<string[]>([]);
  return <div className="accordion-doc">
    <Preview title="Accordion" caption="제목 영역을 눌러 상세 안내를 확인해보세요" status={`${value.length}개 펼침`}>
      <div className="accordion-doc-playground">
        <div className="accordion-doc-preview-heading"><span>WEDDING GUIDE</span><h3>예식 준비, 궁금한 점</h3></div>
        <Accordion aria-label="예식 준비 안내" type={type} variant={variant} size={size} disabled={disabled} highlight={highlight}
          value={value} onValueChange={setValue} headingLevel={4}>
          <Accordion.Item value="start" title="예식 준비는 언제 시작하면 좋을까요?"
            prefix={prefix ? <CalendarDays /> : undefined} description={description ? '준비 일정과 우선순위' : undefined}>
            <p>원하는 예식 시기와 예산을 먼저 정해보세요. 두 사람이 중요하게 생각하는 조건을 모으면 공간과 업체를 비교하기 쉬워져요.</p>
          </Accordion.Item>
          <Accordion.Item value="checklist" title="체크리스트는 어떻게 활용하나요?"
            prefix={prefix ? <ClipboardList /> : undefined} description={description ? '할 일과 일정 관리' : undefined}>
            <p>공간·촬영·의상처럼 준비할 일을 나누고, 항목마다 일정과 담당자를 기록해요. 끝낸 일은 표시해 다음 준비를 확인하세요.</p>
          </Accordion.Item>
          <Accordion.Item value="together" title="함께 결정할 내용은 어떻게 정리하나요?"
            prefix={prefix ? <Heart /> : undefined} description={description ? '서로의 기준 맞추기' : undefined}>
            <p>각자 원하는 조건을 적고 함께 비교해보세요. 꼭 필요한 조건과 조정할 수 있는 조건을 나누면 결정한 이유도 남길 수 있어요.</p>
          </Accordion.Item>
        </Accordion>
      </div>
    </Preview>
    <div className="accordion-doc-controls">
      <label>배치<select value={variant} onChange={(event) => setVariant(event.target.value as AccordionVariant)}><option value="inline">inline · 이어진 목록</option><option value="separated">separated · 개별 박스</option></select></label>
      <label>크기<select value={size} onChange={(event) => setSize(event.target.value as AccordionSize)}><option value="medium">medium</option><option value="large">large</option></select></label>
      <label>펼침 방식<select value={type} onChange={(event) => { const next = event.target.value as AccordionType; setType(next); if (next === 'single') setValue((current) => current.slice(0, 1)); }}><option value="single">single · 하나씩</option><option value="multiple">multiple · 여러 개</option></select></label>
      <label className="accordion-doc-check"><input type="checkbox" checked={prefix} onChange={(event) => setPrefix(event.target.checked)} />아이콘</label>
      <label className="accordion-doc-check"><input type="checkbox" checked={description} onChange={(event) => setDescription(event.target.checked)} />설명</label>
      <label className="accordion-doc-check"><input type="checkbox" checked={highlight} onChange={(event) => setHighlight(event.target.checked)} />배경 강조</label>
      <label className="accordion-doc-check"><input type="checkbox" checked={disabled} onChange={(event) => setDisabled(event.target.checked)} />비활성화</label>
    </div>
    <pre className="accordion-doc-code"><code>{`<Accordion type="${type}" variant="${variant}" size="${size}"
  value={value} onValueChange={setValue}${highlight ? '' : '\n  highlight={false}'}${disabled ? '\n  disabled' : ''}
  aria-label="예식 준비 안내">
  <Accordion.Item value="start" title="예식 준비는 언제 시작하면 좋을까요?"${prefix ? '\n    prefix={<CalendarDays />}' : ''}${description ? '\n    description="준비 일정과 우선순위"' : ''}>
    <p>원하는 예식 시기와 예산을 먼저 정해보세요.</p>
  </Accordion.Item>
  <Accordion.Item value="checklist" title="체크리스트는 어떻게 활용하나요?">
    <p>할 일을 나누고 일정과 담당자를 기록해요.</p>
  </Accordion.Item>
</Accordion>`}</code></pre>
  </div>;
}

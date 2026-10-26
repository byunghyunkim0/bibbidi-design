import { AccordionPrimitive } from '../../../../components/accordion';
import { TextField } from '../../../../components/text-field';
import { Preview } from '../../../components/Preview';

export function CustomComposition() {
  return <div className="accordion-doc accordion-doc-stack">
    <p className="accordion-doc-intro">표준 외형은 Accordion을 사용해요. 화면 고유의 헤더나 배치가 필요하면 AccordionPrimitive의 기본 요소를 조합하세요. 펼침 상태·키보드 탐색·접근성 연결은 공유하고, 업무 데이터와 외형은 사용처에서 관리해요.</p>
    <Preview title="Custom composition" caption="요약 정보는 제목 버튼 밖에 배치하고 화면의 CSS로 정렬해요">
      <AccordionPrimitive.Root className="accordion-doc-custom" headingLevel={3} aria-label="문서 안내">
        <AccordionPrimitive.Item value="guide" className="accordion-doc-custom-item">
          <div className="accordion-doc-custom-row">
            <AccordionPrimitive.Header className="accordion-doc-custom-heading">
              <AccordionPrimitive.Trigger className="accordion-doc-custom-trigger">이용 안내</AccordionPrimitive.Trigger>
            </AccordionPrimitive.Header>
            <span className="accordion-doc-custom-meta">수정됨</span>
          </div>
          <AccordionPrimitive.Content className="accordion-doc-custom-content">
            <p>화면마다 다른 내용과 배치를 같은 펼침 동작으로 구성할 수 있어요.</p>
            <TextField label="메모" aria-label="안내 메모" defaultValue="접어도 유지되는 값" />
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      </AccordionPrimitive.Root>
    </Preview>
    <pre className="accordion-doc-code"><code>{`<AccordionPrimitive.Root headingLevel={3}>
  <AccordionPrimitive.Item value="guide">
    <div className="screen-header">
      <AccordionPrimitive.Header>
        <AccordionPrimitive.Trigger ref={triggerRef}>
          이용 안내
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>
      <span>수정됨</span>
    </div>
    <AccordionPrimitive.Content>안내 내용</AccordionPrimitive.Content>
  </AccordionPrimitive.Item>
</AccordionPrimitive.Root>`}</code></pre>
    <p className="accordion-doc-note">기본 요소에는 시각 스타일이 없어요. 크기·여백·색상·포커스 표시와 상태별 외형을 사용처에서 지정하세요. Header에는 Trigger만 넣고, 별도 요약이나 조작 요소는 Header 밖에 배치해요. Trigger 안에는 버튼·링크·입력을 중첩하지 않아요. Item·Trigger·Content의 data-state, Item의 data-disabled와 Trigger의 disabled 상태를 이용할 수 있고, Root의 펼침 상태 API는 표준 Accordion과 같아요.</p>
  </div>;
}

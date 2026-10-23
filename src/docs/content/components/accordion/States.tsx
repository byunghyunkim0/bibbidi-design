import { Accordion } from '../../../../components/accordion';

export function States() {
  return <div className="accordion-doc accordion-doc-stack">
    <p className="accordion-doc-intro">열림 여부와 조작 가능 여부는 별도로 관리해요. 펼친 트리거는 bg-brand-weak, 누르는 동안은 bg-neutral-weak를 사용해요. Tab으로 이동하면 stroke-focus-ring이 표시돼요. 아래 활성 항목에서 직접 확인할 수 있어요.</p>
    <Accordion type="multiple" variant="separated" defaultValue={['open', 'disabled-open']} aria-label="열림과 비활성 상태 예시">
      <Accordion.Item value="closed" title="접힘 · 활성" description="누르면 상세 내용을 펼쳐요"><p>펼친 제목을 다시 누르면 접혀요.</p></Accordion.Item>
      <Accordion.Item value="open" title="펼침 · 활성" description="내용을 읽고 다시 접을 수 있어요"><p>제목 영역의 배경과 위쪽 화살표로 펼침 상태를 보여줘요.</p></Accordion.Item>
      <Accordion.Item value="disabled" title="접힘 · 비활성" description="지금은 펼칠 수 없어요" disabled><p>비활성 트리거로는 이 내용을 펼칠 수 없어요.</p></Accordion.Item>
      <Accordion.Item value="disabled-open" title="펼침 · 비활성" description="읽을 수 있지만 접을 수 없어요" disabled><p>비활성화해도 기존 펼침 상태를 유지해요. 패널의 내용은 흐리게 처리하지 않아요.</p></Accordion.Item>
    </Accordion>
    <p className="accordion-doc-note">disabled는 트리거의 클릭과 키보드 조작을 막고 Tab 순서에서 제외해요. 그룹에 지정하면 모든 트리거에 적용돼요. 패널 안의 링크나 입력은 별도로 비활성화해야 해요. 사용할 수 없는 이유는 항목 설명이나 주변 안내로 알려주세요.</p>
  </div>;
}

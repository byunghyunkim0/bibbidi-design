import { SelectBox } from '../../../../components/select-box';
export function States() {
  return <div className="select-box-doc select-box-doc-stack">
    <p className="select-box-doc-intro">선택하면 Ink 색상의 2px 테두리와 연한 Gold 배경으로 구분해요. 테두리는 stroke-selected, 배경은 bg-brand-weak 토큰을 사용해요. 테두리를 덧씌워 박스 크기는 유지하고, 누르는 동안 박스 전체의 배경이 짙어지며 콘텐츠가 살짝 줄어들어요. 비활성 항목은 선택 배경을 표시하지 않고 클릭과 키보드 입력에서 제외해요.</p>
    <div><h3 className="select-box-doc-label">선택 · 미선택 × 활성 · 비활성</h3>
      <SelectBox type="multiple" defaultValue={['selected', 'disabled-selected']} columns={2} aria-label="선택과 비활성 상태">
        <SelectBox.Item value="selected" label="선택됨" description="다시 누르면 해제돼요" /><SelectBox.Item value="unselected" label="미선택" description="박스 전체를 눌러보세요" />
        <SelectBox.Item value="disabled-selected" label="선택 · 비활성" description="선택값을 유지해요" disabled /><SelectBox.Item value="disabled" label="미선택 · 비활성" description="선택할 수 없어요" disabled />
      </SelectBox>
    </div>
    <div><h3 className="select-box-doc-label">그룹 전체 비활성화</h3>
      <SelectBox defaultValue="closed" disabled aria-label="마감된 예약"><SelectBox.Item value="closed" label="오전 예식" /><SelectBox.Item value="evening" label="저녁 예식" /></SelectBox>
      <pre className="select-box-doc-code"><code>{`<SelectBox disabled defaultValue="closed" aria-label="마감된 예약">
  <SelectBox.Item value="closed" label="오전 예식" />
  <SelectBox.Item value="evening" label="저녁 예식" />
</SelectBox>`}</code></pre>
    </div>
  </div>;
}

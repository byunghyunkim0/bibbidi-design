import { Checkbox } from '../../../../components/checkbox';

export function Variants() {
  return (
    <div className="checkbox-doc checkbox-doc-stack">
      <p className="checkbox-doc-intro">Circle은 원형 배경으로 선택을 강조해요. Line은 체크 표시만 남겨 목록을 가볍게 구성해요. 한 목록에서는 같은 형태와 크기를 유지하세요.</p>
      <div className="checkbox-doc-grid">
        <div className="checkbox-doc-card"><h3>Circle</h3><label className="checkbox-doc-option"><Checkbox.Circle defaultChecked />선택한 옵션</label><label className="checkbox-doc-option"><Checkbox.Circle />선택하지 않은 옵션</label></div>
        <div className="checkbox-doc-card"><h3>Line</h3><label className="checkbox-doc-option"><Checkbox.Line defaultChecked />선택한 옵션</label><label className="checkbox-doc-option"><Checkbox.Line />선택하지 않은 옵션</label></div>
      </div>
      <div>
        <h3 className="checkbox-doc-label">크기 · size</h3>
        <p className="checkbox-doc-intro">기본 표시는 24px이에요. size에 양수를 전달하면 표시 크기를 바꿀 수 있어요. 클릭 영역은 표시 크기와 관계없이 최소 44 × 44px을 유지해요.</p>
        <div className="checkbox-doc-sizes">{[20, 24, 32].map((size) => <div key={size}><span>{size}px</span><label><Checkbox.Circle size={size} defaultChecked aria-label={`Circle ${size}px`} /></label><label><Checkbox.Line size={size} defaultChecked aria-label={`Line ${size}px`} /></label></div>)}</div>
        <pre className="checkbox-doc-code"><code>{`<Checkbox.Circle defaultChecked size={24} aria-label="스튜디오 촬영" />
<Checkbox.Line defaultChecked size={32} aria-label="드레스 피팅" />`}</code></pre>
      </div>
    </div>
  );
}

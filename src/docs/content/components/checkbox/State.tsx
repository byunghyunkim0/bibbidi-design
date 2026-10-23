import { useState } from 'react';
import { Checkbox } from '../../../../components/checkbox';
import { Button } from '../../../../components/button';

export function State() {
  const [checked, setChecked] = useState(false);

  return (
    <div className="checkbox-doc checkbox-doc-stack">
      <div>
        <h3 className="checkbox-doc-label">외부 상태 · checked</h3>
        <p className="checkbox-doc-intro">다른 UI와 선택을 연결할 때 checked와 onCheckedChange를 함께 사용해요. 아래 두 형태는 같은 상태를 공유해요.</p>
        <div className="checkbox-doc-grid">
          <label className="checkbox-doc-option"><Checkbox.Circle checked={checked} onCheckedChange={setChecked} />촬영 옵션 · Circle</label>
          <label className="checkbox-doc-option"><Checkbox.Line checked={checked} onCheckedChange={setChecked} />촬영 옵션 · Line</label>
        </div>
        <pre className="checkbox-doc-code"><code>{`const [checked, setChecked] = useState(false);

<Checkbox.Circle checked={checked} onCheckedChange={setChecked} aria-label="촬영 옵션" />
<Checkbox.Line checked={checked} onCheckedChange={setChecked} aria-label="촬영 옵션" />`}</code></pre>
      </div>
      <div>
        <h3 className="checkbox-doc-label">내부 상태 · defaultChecked</h3>
        <p className="checkbox-doc-intro">처음 선택만 지정하고 이후 입력은 브라우저에 맡겨요. name과 value를 전달하면 선택된 활성 항목이 폼에 포함돼요. 초기화 버튼은 처음 선택으로 되돌려요.</p>
        <form className="checkbox-doc-form">
          <label className="checkbox-doc-option"><Checkbox.Circle name="extras" value="album" defaultChecked />앨범 추가</label>
          <label className="checkbox-doc-option"><Checkbox.Line name="extras" value="frame" />액자 추가</label>
          <Button type="reset" size="small" color="dark" variant="weak">초기화</Button>
        </form>
        <pre className="checkbox-doc-code"><code>{`<Checkbox.Circle name="extras" value="album" defaultChecked aria-label="앨범 추가" />
<Checkbox.Line name="extras" value="frame" aria-label="액자 추가" />`}</code></pre>
      </div>
      <div>
        <h3 className="checkbox-doc-label">비활성화 · disabled</h3>
        <p className="checkbox-doc-intro">선택 상태를 유지하면서 입력을 막아요. Tab 이동과 폼 제출에서 제외돼요. 선택할 수 없는 이유는 가까운 설명으로 안내하세요.</p>
        <div className="checkbox-doc-grid">
          <div className="checkbox-doc-card"><label className="checkbox-doc-option"><Checkbox.Circle defaultChecked disabled />Circle · 선택됨</label><label className="checkbox-doc-option"><Checkbox.Circle disabled />Circle · 선택 안 됨</label></div>
          <div className="checkbox-doc-card"><label className="checkbox-doc-option"><Checkbox.Line defaultChecked disabled />Line · 선택됨</label><label className="checkbox-doc-option"><Checkbox.Line disabled />Line · 선택 안 됨</label></div>
        </div>
        <pre className="checkbox-doc-code"><code>{`<Checkbox.Circle defaultChecked disabled aria-label="기본 포함 옵션" />
<Checkbox.Line disabled aria-label="마감된 옵션" />`}</code></pre>
      </div>
    </div>
  );
}

import { ClearExample, PasswordExample, SelectionExample } from './examples/ActionExamples';
export function Actions() {
  return <div className="text-field-doc text-field-doc-stack">
    <div className="text-field-doc-example"><h3 className="text-field-doc-label">TextField.Clearable · 한 번에 지우기</h3><ClearExample /></div>
    <div className="text-field-doc-example"><h3 className="text-field-doc-label">TextField.Password · 표시 여부 전환</h3><PasswordExample /></div>
    <div className="text-field-doc-example"><h3 className="text-field-doc-label">TextField.Button · 선택 화면 열기</h3><SelectionExample /></div>
    <pre className="text-field-doc-code"><code>{`<TextField.Clearable label="관심 지역" value={region}
  onChange={(event) => setRegion(event.target.value)}
  onClear={() => setRegion('')}
/>
<TextField.Password label="비밀번호" autoComplete="new-password"
  onVisibilityChange={(visible) => setVisible(visible)}
/>
<TextField.Button label="예식 지역" value={region}
  aria-haspopup="dialog" aria-expanded={open}
  onClick={() => setOpen(true)}
/>`}</code></pre>
    <p className="text-field-doc-note">Clearable과 Password의 오른쪽 영역은 내장 버튼이 사용해요. Button은 실제 button 요소로, 텍스트를 직접 입력하거나 값을 폼에 제출하지 않아요. 선택 결과를 제출하려면 name을 가진 hidden input 등을 별도로 연결하세요. Button의 right에는 아이콘처럼 상호작용하지 않는 요소를 넣어요.</p>
  </div>;
}

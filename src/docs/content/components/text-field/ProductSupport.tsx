const rows = [
  ['기본 입력·Button', '지원', '지원', '입력은 input, 선택 트리거는 button. ref는 실제 요소를 가리켜요.'],
  ['labelHidden', '지원', '지원', '값과 관계없이 시각적으로 숨기고 접근성 이름은 유지해요.'],
  ['라벨 기본 표시', 'appear · 값이 있을 때', '항상 표시', '제품의 폼 배치를 유지해요. DS 예제에서 항상 표시하려면 labelOption="sustain"을 지정하세요.'],
  ['variant', 'box · line · big · hero', 'box · line', '공통 box·line의 의미를 유지해요. 제품은 큰 입력 형태를 아직 제공하지 않아요.'],
  ['labelOption', 'appear · sustain', '지원 안 함', '제품은 labelHidden으로 숨김 여부를 정해요.'],
  ['Clearable · Password', '지원', '지원 안 함', '제품에서 사용할 때는 별도 반영과 동작 검증이 필요해요.'],
  ['prefix · suffix', '지원', '지원 안 함', '제품의 네이티브 input 속성과 DS의 장식용 문자열 API를 구분해요.'],
  ['right', '입력·Button 지원', '입력 지원', 'Button의 장식용 오른쪽 요소 교체는 제품에서 지원하지 않아요.'],
  ['Button.required', '필수 표시·설명', '필수 표시·설명', '폼 검증은 사용처 책임이에요. 도움말과 외부 설명도 함께 연결해요.'],
];

export function ProductSupport() {
  return <div className="text-field-doc text-field-doc-stack">
    <p className="text-field-doc-intro">2026-bibbidi는 자체 공용 컴포넌트로 필요한 기능을 제공해요. 같은 이름으로 지원하는 동작은 맞추고, DS의 전체 API를 제품에서 사용할 수 있다고 가정하지 않아요. 아래는 현재 구현으로 확인한 지원 범위예요.</p>
    <div className="text-field-doc-table-wrap" tabIndex={0} role="region" aria-label="TextField 제품 지원 범위">
      <table className="text-field-doc-table"><thead><tr><th scope="col">API</th><th scope="col">디자인 시스템</th><th scope="col">2026-bibbidi</th><th scope="col">적용 기준</th></tr></thead>
        <tbody>{rows.map(([name, design, product, description]) => <tr key={name}><th scope="row">{name}</th><td>{design}</td><td>{product}</td><td>{description}</td></tr>)}</tbody>
      </table>
    </div>
    <p className="text-field-doc-note">제품에서 DS 구현으로 교체할 때는 라벨 표시·입력 타입·폼 초기화·ref 사용을 확인하세요. 제품의 기본 입력은 네이티브 input 속성을 넓게 받지만 DS의 type은 문서화된 텍스트 입력 타입으로 제한돼요. 날짜·시간 선택은 제품의 PickerField에서 DatePicker·TimePicker·Popover·BottomSheet를 조합해요.</p>
  </div>;
}

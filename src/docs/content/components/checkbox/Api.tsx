const props = [
  ['inputType', "'checkbox' | 'radio'", "'checkbox'", '네이티브 입력 유형. radio는 같은 name으로 그룹을 구성해요.'],
  ['size', 'number', '24', '표시 크기(px). 0 이하나 유한하지 않은 값은 기본 크기로 처리해요.'],
  ['checked', 'boolean', '—', '외부에서 관리하는 선택 여부. 변경 콜백으로 상태를 갱신하세요.'],
  ['defaultChecked', 'boolean', 'false', '내부 상태의 초깃값. checked와 함께 전달하지 않아요.'],
  ['onCheckedChange', '(checked: boolean) => void', '—', '입력 변경 시 선택 여부를 전달해요.'],
  ['onChange', 'ChangeEventHandler<HTMLInputElement>', '—', '표준 input 변경 이벤트. onCheckedChange보다 먼저 호출돼요.'],
  ['disabled', 'boolean', 'false', '조작과 Tab 이동을 막고 폼 데이터에서 제외해요.'],
  ['name / value', 'string', '— / "on"', '폼 필드 이름과 제출할 값. 선택한 활성 항목만 제출해요.'],
  ['id / aria-label / aria-labelledby', 'string', '—', 'label 연결 또는 입력의 접근 가능한 이름'],
  ['aria-describedby', 'string', '—', '추가 설명 요소의 id'],
  ['aria-disabled', 'boolean | "true" | "false"', '—', 'true는 disabled와 같은 동작을 적용해요.'],
  ['className / style', 'string / CSSProperties', '—', '바깥 클릭 영역에 적용하는 클래스와 스타일'],
  ['ref', 'Ref<HTMLInputElement>', '—', '실제 input 참조. focus() 등의 메서드를 사용할 수 있어요.'],
];

export function Api() {
  return (
    <div className="checkbox-doc">
      <p className="checkbox-doc-intro">Checkbox.Circle과 Checkbox.Line은 같은 CheckboxProps를 사용해요. Checkbox는 Circle과 동일해요. type, role, size, children, aria-checked, readOnly를 제외한 표준 input 속성을 지원하며 type 대신 inputType을 사용해요.</p>
      <pre className="checkbox-doc-code"><code>{`import { Checkbox } from './components/checkbox';
import type { CheckboxProps } from './components/checkbox';

<label>
  <Checkbox.Circle name="agreement" value="terms" />
  이용약관 동의
</label>
<Checkbox.Line defaultChecked aria-label="앨범 추가" />`}</code></pre>
      <h3 className="checkbox-doc-label checkbox-doc-api-title">CheckboxProps</h3>
      <div className="checkbox-doc-table-wrap" tabIndex={0} role="region" aria-label="CheckboxProps 속성 표">
        <table className="checkbox-doc-table"><thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead><tbody>{props.map(([name, type, defaultValue, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{defaultValue}</code></td><td>{description}</td></tr>)}</tbody></table>
      </div>
      <p className="checkbox-doc-note">onCheckedChange와 onChange는 내부 상태 모드에서도 호출돼요. 코드에서 checked를 직접 변경하거나 form.reset()을 호출할 때는 변경 콜백이 실행되지 않아요. 폼 초기화는 내부 상태를 defaultChecked로 복원하며, 외부 상태는 부모에서 초기화해야 해요. inputType="radio"에서는 새로 선택된 입력의 콜백만 실행돼요.</p>
    </div>
  );
}

const props = [
  ['checked', 'boolean', '—', '외부에서 관리하는 켜짐 상태. onChange에서 상태를 갱신해요.'],
  ['defaultChecked', 'boolean', 'false', '내부 상태의 초깃값. checked와 동시에 사용하지 않아요.'],
  ['onChange', '(event: ChangeEvent<HTMLInputElement>, checked: boolean) => void', '—', '변경 이벤트와 변경 후 상태를 전달해요. 내부 상태 모드에서도 호출해요.'],
  ['disabled', 'boolean', 'false', '클릭, 키보드 입력, 초점 이동을 막고 폼 데이터에서 제외해요.'],
  ['hasTouchEffect', 'boolean', 'true', '누르는 동안의 손잡이 확장과 트랙 색상 변화를 사용해요.'],
  ['name / value', 'string', '— / "on"', '폼 필드 이름과 제출할 값. 켜진 활성 항목만 제출돼요.'],
  ['id / aria-label / aria-labelledby', 'string', '—', 'label 연결 또는 접근 가능한 이름을 지정해요.'],
  ['aria-describedby', 'string', '—', '설명 요소의 id를 연결해요.'],
  ['aria-disabled', 'boolean | "true" | "false"', '—', 'true이면 disabled와 동일하게 조작을 막아요.'],
  ['onClick', 'MouseEventHandler<HTMLInputElement>', '—', '네이티브 input의 클릭 이벤트. 상태 갱신에는 onChange를 사용해요.'],
  ['className / style', 'string / CSSProperties', '—', '바깥 터치 영역의 클래스와 인라인 스타일'],
  ['ref', 'Ref<HTMLInputElement>', '—', '네이티브 input 요소 참조. focus() 등을 사용할 수 있어요.'],
];

export function Api() {
  return (
    <div className="switch-doc">
      <p className="switch-doc-intro">Switch는 type="checkbox", role="switch"인 input으로 동작해요. type, role, size, children, aria-checked, readOnly를 제외한 표준 input 속성을 지원해요. checked로 전달한 상태는 부모가 관리하고, defaultChecked로 시작한 상태는 네이티브 input이 관리해요.</p>
      <pre className="switch-doc-code"><code>{`import { useState } from 'react';
import { Switch } from './components/switch';
import type { SwitchProps } from './components/switch';

function NotificationSetting() {
  const [checked, setChecked] = useState(true);

  return (
    <Switch
      checked={checked}
      onChange={(_, nextChecked) => setChecked(nextChecked)}
      aria-label="일정 알림"
    />
  );
}`}</code></pre>
      <h3 className="switch-doc-label switch-doc-api-title">SwitchProps</h3>
      <div className="switch-doc-table-wrap" tabIndex={0} role="region" aria-label="SwitchProps 속성 표">
        <table className="switch-doc-table">
          <thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
          <tbody>{props.map(([name, type, defaultValue, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{defaultValue}</code></td><td>{description}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="switch-doc-note">form.reset()은 내부 상태를 defaultChecked로 복원해요. 외부 상태는 폼의 onReset에서 부모 상태도 직접 초기화하세요. 비활성화 상태를 바꾸어도 checked는 유지돼요.</p>
    </div>
  );
}

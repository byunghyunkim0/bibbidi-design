const props = [
  ['label', 'string', '필수', '필드 이름. 숨겨진 상태에서도 접근성 이름으로 연결돼요.'],
  ['variant', "'box' | 'line' | 'big' | 'hero'", "'box'", '입력 영역 형태와 타이포그래피'],
  ['labelOption', "'appear' | 'sustain'", "'appear'", '값이 있을 때만 라벨 표시 / 항상 표시'],
  ['labelHidden', 'boolean', 'false', '값과 labelOption에 관계없이 시각적 라벨을 숨겨요. 접근성 이름은 유지해요.'],
  ['value / defaultValue', 'string', "— / ''", '제어 값 / 내부 상태의 초기값. 함께 사용하지 마세요.'],
  ['onChange', 'ChangeEventHandler<HTMLInputElement>', '—', '입력 변경 이벤트. event.target.value로 값을 읽어요.'],
  ['help', 'ReactNode', '—', '입력과 aria-describedby로 연결되는 도움말'],
  ['hasError', 'boolean', 'false', '오류 외형과 aria-invalid. 검증이나 제출 차단은 별도로 구현해요.'],
  ['prefix / suffix', 'string', '—', '입력 앞뒤의 장식용 문자열. 실제 입력값에는 포함되지 않아요.'],
  ['right', 'ReactNode', '—', '사용자가 제공하는 보조 액션 또는 정보'],
  ['type', "'text' | 'email' | 'tel' | 'url' | 'search' | 'number' | 'password'", "'text'", '네이티브 입력 타입'],
  ['disabled / readOnly', 'boolean', 'false', '초점·제출 제외 / 수정만 제한'],
  ['placeholder / autoComplete / inputMode', '기본 input 속성', '—', '입력 예시, 자동완성, 모바일 키패드'],
  ['name / form / required / pattern / minLength / maxLength', '기본 input 속성', '—', '네이티브 폼 제출과 브라우저 검증'],
  ['id', 'string', '자동 생성', '입력 ID. 라벨과 도움말 ID도 여기서 파생돼요.'],
  ['onFocus / onBlur', 'FocusEventHandler<HTMLInputElement>', '—', '초점과 검증 시점 처리'],
  ['className / style', 'string / CSSProperties', '—', '필드 전체를 감싸는 요소의 스타일'],
  ['ref', 'Ref<HTMLInputElement>', '—', '실제 input 참조. focus() 등에 사용해요.'],
];
function PropsTable({ title, rows }: { title: string; rows: string[][] }) {
  return <div><h3 className="text-field-doc-label">{title}</h3><div className="text-field-doc-table-wrap" tabIndex={0} role="region" aria-label={`${title} 속성 표`}>
    <table className="text-field-doc-table"><thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
      <tbody>{rows.map(([name, type, fallback, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{fallback}</code></td><td>{description}</td></tr>)}</tbody>
    </table></div></div>;
}
export function Api() {
  return <div className="text-field-doc text-field-doc-stack">
    <p className="text-field-doc-intro">TextField는 실제 input을 사용해요. className과 style은 바깥 요소에 적용하고 나머지 네이티브 속성, 이벤트, aria-*는 input에 전달해요.</p>
    <pre className="text-field-doc-code"><code>{`import { useState } from 'react';
import { TextField } from './components/text-field';
import type { TextFieldProps, TextFieldVariant, TextFieldLabelOption,
  TextFieldClearableProps, TextFieldPasswordProps, TextFieldButtonProps
} from './components/text-field';

function NameForm() {
  const [name, setName] = useState('');
  return (
    <form onSubmit={(event) => {
      event.preventDefault();
      console.log(new FormData(event.currentTarget).get('guestName'));
    }} onReset={() => setName('')}>
      <TextField.Clearable label="이름" labelOption="sustain"
        name="guestName" autoComplete="name" required
        value={name} onChange={(event) => setName(event.target.value)}
        onClear={() => setName('')}
      />
      <button type="reset">초기화</button>
      <button type="submit">저장</button>
    </form>
  );
}`}</code></pre>
    <PropsTable title="TextFieldProps" rows={props} />
    <PropsTable title="TextFieldClearableProps" rows={[
      ['상속', "Omit<TextFieldProps, 'right'>", '—', '입력값이 있고 수정 가능할 때 지우기 버튼을 표시해요.'],
      ['onClear', '() => void', '—', '지우기 버튼 클릭 시 호출. 내부 상태는 자동으로 비워요. value를 전달했다면 이 콜백에서 제어 값을 비우세요. onChange는 호출하지 않아요.'],
    ]} />
    <PropsTable title="TextFieldPasswordProps" rows={[
      ['상속', "Omit<TextFieldProps, 'right' | 'type'>", '—', '표시 상태에 따라 type을 password와 text로 전환해요.'],
      ['onVisibilityChange', '(visible: boolean) => void', '—', '표시 버튼으로 상태를 바꿀 때 호출해요. 초기값은 숨김이며 폼 초기화 시 다시 숨겨져요.'],
    ]} />
    <PropsTable title="TextFieldButtonProps" rows={[
      ['공통 구성', 'label / variant / labelOption / labelHidden / help / hasError / prefix / suffix', 'TextField와 동일', '실제 button 요소를 사용하며 입력 전용 속성은 받지 않아요.'],
      ['required', 'boolean', 'false', '필수 표시와 접근성 설명. 버튼에 네이티브 필수 검증을 추가하지 않아요.'],
      ['value / placeholder', 'string', "— / '선택해주세요'", '표시할 선택값 / 비어 있을 때의 안내'],
      ['right', 'ReactNode', 'ChevronDown 아이콘', '장식용 요소. 중첩 버튼이나 링크를 넣지 마세요. null로 숨길 수 있어요.'],
      ['onClick / disabled / aria-*', '기본 button 속성', '—', '선택 창 열기, 비활성화와 접근성 속성'],
      ['className / style / id', '기본 HTML 속성', '—', '외부 스타일과 버튼 ID. ID 생략 시 자동 생성해요.'],
      ['ref', 'Ref<HTMLButtonElement>', '—', '실제 button 참조'],
    ]} />
    <p className="text-field-doc-note">TextField.Button의 hasError는 오류 외형과 도움말에 적용돼요. 일반 입력과 달리 aria-invalid를 자동 적용하지 않으며, 선택값 검증과 제출 차단은 사용처에서 처리해요. 필수 안내·외부 aria-describedby·help는 함께 연결돼요.</p>
    <p className="text-field-doc-note">defaultValue로 사용하면 내부 상태가 폼 초기화 시 초기값으로 돌아가요. value로 제어하면 폼의 onReset에서 값을 직접 갱신하세요. 입력 중 제어/비제어 모드를 바꾸지 마세요. format, paddingTop, paddingBottom은 제공하지 않아요. 값 변환은 화면의 이벤트에서, 여백은 바깥 레이아웃에서 관리해요.</p>
  </div>;
}

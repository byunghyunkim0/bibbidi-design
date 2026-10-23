const rows = [
  ['label', 'string', '필수', '필드 이름. 실제 label과 textarea를 연결해요.'],
  ['variant', "'box' | 'line' | 'big' | 'hero'", "'box'", 'Text Field와 같은 형태와 글꼴'],
  ['labelOption', "'appear' | 'sustain'", "'appear'", '값이 있을 때 표시 / 항상 표시. 숨긴 라벨도 접근성 이름으로 유지돼요.'],
  ['height', 'string | number', '자동 조절', '입력 영역의 고정 높이. 숫자는 px, 문자열은 CSS 길이예요. 생략 또는 auto면 내용에 맞춰 조절해요.'],
  ['minHeight', 'string | number', 'rows에 따른 최소 높이', '자동/고정 높이 모두에 적용해요. 라벨과 도움말은 포함하지 않아요.'],
  ['rows', 'number', '3', 'minHeight를 생략했을 때 최소 줄 수. 기본 최소 높이는 해당 줄 수와 내부 여백·테두리를 합해요. 양의 정수를 사용하세요.'],
  ['value / defaultValue', 'string', "— / ''", '외부 제어 값 / 내부 상태의 초기값'],
  ['onChange', 'ChangeEventHandler<HTMLTextAreaElement>', '—', 'event.target.value로 줄바꿈을 포함한 값을 읽어요.'],
  ['help', 'ReactNode', '—', 'aria-describedby로 연결되는 도움말. 내용 변경은 aria-live="polite"로 전달해요.'],
  ['hasError', 'boolean', 'false', '오류 외형과 aria-invalid. 자체 검증이나 제출 차단은 하지 않아요.'],
  ['disabled / readOnly', 'boolean', 'false', '초점·제출 제외 / 수정만 제한'],
  ['placeholder', 'string', '—', '입력 전 표시하는 짧은 예시'],
  ['name / form', 'string', '—', '제출할 필드 이름 / 연결할 form ID'],
  ['required / minLength / maxLength', '기본 textarea 속성', '—', '브라우저의 필수·길이 검증과 입력 제한'],
  ['onFocus / onBlur', 'FocusEventHandler<HTMLTextAreaElement>', '—', '초점 변경과 검증 시점 처리'],
  ['id', 'string', '자동 생성', 'textarea ID. 라벨과 도움말 ID도 이 값에서 파생돼요.'],
  ['className / style', 'string / CSSProperties', '—', '필드 바깥 요소 스타일. 입력 높이는 height/minHeight로 지정해요.'],
  ['ref', 'Ref<HTMLTextAreaElement>', '—', '실제 textarea 참조. focus(), setSelectionRange() 등에 사용해요.'],
];
export function Api() {
  return <div className="textarea-doc textarea-doc-stack">
    <p className="textarea-doc-intro">TextArea는 실제 textarea 요소를 사용해요. 구성 속성을 제외한 네이티브 textarea 속성과 이벤트, aria-*는 입력 요소에 전달해요. prefix, suffix, right는 제공하지 않아요.</p>
    <pre className="textarea-doc-code"><code>{`import { useState } from 'react';
import { TextArea } from './components/text-area';
import type { TextAreaProps, TextAreaVariant, TextAreaLabelOption
} from './components/text-area';

function RequestForm() {
  const [message, setMessage] = useState('');
  return (
    <form onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      console.log(data.get('message'));
    }} onReset={() => setMessage('')}>
      <TextArea label="상담 요청 사항" labelOption="sustain"
        name="message" required maxLength={200}
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        minHeight={120}
        help="상담하고 싶은 내용을 남겨주세요."
      />
      <button type="reset">초기화</button>
      <button type="submit">저장</button>
    </form>
  );
}`}</code></pre>
    <div><h3 className="textarea-doc-label">TextAreaProps</h3><div className="textarea-doc-table-wrap" tabIndex={0} role="region" aria-label="TextAreaProps 속성 표">
      <table className="textarea-doc-table"><thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead><tbody>{rows.map(([name, type, fallback, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{fallback}</code></td><td>{description}</td></tr>)}</tbody></table>
    </div></div>
    <p className="textarea-doc-note">value와 defaultValue는 함께 사용하지 마세요. 내부 상태는 폼 초기화 시 defaultValue로 돌아가요. value로 제어하는 폼은 onReset에서 상태도 갱신하세요. 글자 수 표시와 검증 조건은 화면에서 관리해요. 여러 줄 입력에는 input 전용인 type, pattern을 사용하지 않아요.</p>
  </div>;
}

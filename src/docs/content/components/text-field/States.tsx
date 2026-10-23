import { TextField } from '../../../../components/text-field';
import { ValidationExample } from './examples/ValidationExample';
export function States() {
  return <div className="text-field-doc text-field-doc-stack">
    <p className="text-field-doc-intro">초점은 Ink 테두리로, 오류는 Critical 색상과 구체적인 메시지로 표시해요. hasError는 오류를 표현하며, 실제 검증 조건은 사용하는 화면에서 정해요.</p>
    <div className="text-field-doc-grid">
      <TextField label="기본" labelOption="sustain" placeholder="이름 입력" help="필드를 눌러 초점 상태를 확인해보세요." />
      <TextField label="입력됨" labelOption="sustain" defaultValue="김비비" />
      <TextField label="오류" labelOption="sustain" defaultValue="김" hasError help="이름을 두 글자 이상 입력해주세요." />
      <TextField label="비활성화 · 빈 값" labelOption="sustain" placeholder="입력할 수 없어요" disabled />
      <TextField label="비활성화 · 입력값 있음" labelOption="sustain" defaultValue="김비비" disabled help="초점과 폼 제출에서 제외돼요." />
      <TextField label="읽기 전용" labelOption="sustain" defaultValue="김비비" readOnly help="복사와 제출은 가능하고 수정은 제한돼요." />
    </div>
    <div className="text-field-doc-example"><h3 className="text-field-doc-label">검증 예제 · 초점을 벗어날 때 확인</h3><ValidationExample /></div>
    <pre className="text-field-doc-code"><code>{`const [name, setName] = useState('');
const [touched, setTouched] = useState(false);
const invalid = touched && name.trim().length < 2;

<TextField label="예약자 이름" labelOption="sustain"
  value={name} onChange={(event) => setName(event.target.value)}
  onBlur={() => setTouched(true)} hasError={invalid}
  help={invalid ? '이름을 두 글자 이상 입력해주세요.' : '예약 시 사용할 이름이에요.'}
/>`}</code></pre>
  </div>;
}

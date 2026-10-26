import { useState } from 'react';
import { TextField } from '../../../../components/text-field';
import { Button } from '../../../../components/button';
export function Composition() {
  const [requested, setRequested] = useState(false);
  const [phone, setPhone] = useState('');
  return <div className="text-field-doc text-field-doc-stack">
    <div><p className="text-field-doc-intro">sustain은 라벨을 항상 표시해요. appear는 값이 있을 때 표시하며, 빈 필드에서도 스크린 리더가 라벨을 읽을 수 있어요. 여러 항목이 있는 폼에는 sustain을 권장해요.</p>
      <div className="text-field-doc-grid">
        <TextField label="항상 보이는 라벨" labelOption="sustain" placeholder="이름 입력" />
        <TextField label="값이 있을 때 보이는 라벨" labelOption="appear" placeholder="입력하면 라벨이 나타나요" />
      </div>
    </div>
    <div><h3 className="text-field-doc-label">Hidden · 주변 문맥으로 이름을 보여주는 입력</h3>
      <TextField label="할 일 제목" labelHidden variant="line" defaultValue="방문 일정 확인" />
      <p className="text-field-doc-note">labelHidden은 값이 있어도 시각적 라벨을 숨겨요. 화면의 제목·정보 행 등에서 의미가 이미 보일 때 사용하고, label은 접근성 이름으로 계속 제공해요. labelOption보다 우선해요.</p>
    </div>
    <div><h3 className="text-field-doc-label">Prefix / Suffix · 입력 단위</h3><div className="text-field-doc-grid">
      <TextField label="예산 (원)" labelOption="sustain" placeholder="0" prefix="₩" inputMode="numeric" />
      <TextField label="예상 하객 수 (명)" labelOption="sustain" placeholder="0" suffix="명" inputMode="numeric" />
    </div><p className="text-field-doc-note">접두사와 접미사는 장식용 표시예요. 단위는 라벨에도 적고, 폼 값에는 사용자가 입력한 내용만 전달해요. inputMode는 키패드를 제안하며 입력값을 검증하거나 변환하지 않아요.</p></div>
    <div><h3 className="text-field-doc-label">Right · 보조 액션</h3>
      <TextField label="휴대폰 번호" labelOption="sustain" type="tel" autoComplete="tel" placeholder="01012345678" value={phone}
        onChange={(event) => { setPhone(event.target.value); setRequested(false); }}
        right={<Button size="small" variant="weak" color="dark" disabled={!/^01\d{8,9}$/.test(phone) || requested} onClick={() => setRequested(true)}>{requested ? '요청됨' : '인증 요청'}</Button>}
        help={requested ? '인증 요청 버튼을 눌렀어요. 예제에서는 문자를 보내지 않아요.' : '번호를 입력하면 인증 요청을 누를 수 있어요.'} />
    </div>
    <pre className="text-field-doc-code"><code>{`<TextField label="예산 (원)" prefix="₩" inputMode="numeric" />
<TextField label="예상 하객 수 (명)" suffix="명" inputMode="numeric" />
<TextField label="휴대폰 번호" type="tel" autoComplete="tel"
  right={<Button size="small" onClick={requestCode}>인증 요청</Button>}
/>`}</code></pre>
  </div>;
}

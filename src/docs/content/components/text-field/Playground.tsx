import { useState } from 'react';
import { TextField } from '../../../../components/text-field';
import type { TextFieldLabelOption, TextFieldVariant } from '../../../../components/text-field';
import { Button } from '../../../../components/button';
import { Preview } from '../../../components/Preview';

export function Playground() {
  const [value, setValue] = useState('');
  const [variant, setVariant] = useState<TextFieldVariant>('box');
  const [labelOption, setLabelOption] = useState<TextFieldLabelOption>('sustain');
  const [state, setState] = useState('default');
  const [clearable, setClearable] = useState(true);
  const [submitted, setSubmitted] = useState<string | null>(null);
  const Field = clearable ? TextField.Clearable : TextField;
  const code = `<TextField${clearable ? '.Clearable' : ''}
  label="이름" placeholder="이름을 입력해주세요"
  variant="${variant}" labelOption="${labelOption}"
  value={name} onChange={(event) => setName(event.target.value)}${clearable ? '\n  onClear={() => setName(\'\')}' : ''}
  help="${state === 'error' ? '이름을 두 글자 이상 입력해주세요.' : '예약 시 사용할 이름을 적어주세요.'}"${state === 'error' ? '\n  hasError' : state === 'disabled' ? '\n  disabled' : state === 'readonly' ? '\n  readOnly' : ''}
  name="guestName" autoComplete="name" required
/>`;
  return <div className="text-field-doc">
    <Preview title="Text Field" caption="값을 입력하고 형태와 상태를 바꿔보세요">
      <form className="text-field-doc-playground" onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(String(new FormData(event.currentTarget).get('guestName') ?? '제출에서 제외됨'));
      }} onReset={() => { setValue(''); setSubmitted(null); }}>
        <div className="text-field-doc-heading"><span>OUR WEDDING</span><h3>어떤 이름으로 불러드릴까요?</h3><p>두 사람의 시작을 함께 준비해요.</p></div>
        <Field label="이름" placeholder="이름을 입력해주세요" value={value} onChange={(event) => setValue(event.target.value)}
          onClear={() => setValue('')} variant={variant} labelOption={labelOption} name="guestName" autoComplete="name" required
          disabled={state === 'disabled'} readOnly={state === 'readonly'} hasError={state === 'error'}
          help={state === 'error' ? '이름을 두 글자 이상 입력해주세요.' : '예약 시 사용할 이름을 적어주세요.'} />
        <div className="text-field-doc-form-actions"><Button type="reset" size="medium" color="dark" variant="weak">초기화</Button><Button type="submit" size="medium" disabled={state === 'disabled' || state === 'error'}>입력 확인</Button></div>
        <p className="text-field-doc-result" role="status">확인한 이름 <strong>{submitted ?? '—'}</strong></p>
      </form>
    </Preview>
    <div className="text-field-doc-controls">
      <label>형태<select aria-label="형태" value={variant} onChange={(event) => setVariant(event.target.value as TextFieldVariant)}>{['box', 'line', 'big', 'hero'].map((item) => <option key={item}>{item}</option>)}</select></label>
      <label>라벨<select aria-label="라벨 표시" value={labelOption} onChange={(event) => setLabelOption(event.target.value as TextFieldLabelOption)}><option value="sustain">sustain · 항상 표시</option><option value="appear">appear · 값이 있을 때</option></select></label>
      <label>상태<select aria-label="상태" value={state} onChange={(event) => setState(event.target.value)}><option value="default">기본</option><option value="error">오류</option><option value="disabled">비활성화</option><option value="readonly">읽기 전용</option></select></label>
      <label className="text-field-doc-check"><input type="checkbox" checked={clearable} onChange={(event) => setClearable(event.target.checked)} />지우기 버튼</label>
    </div>
    <pre className="text-field-doc-code"><code>{code}</code></pre>
  </div>;
}

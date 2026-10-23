import { useId, useState } from 'react';
import { TextArea } from '../../../../../components/text-area';
import { Button } from '../../../../../components/button';

export function RequestForm() {
  const counterId = useId();
  const [value, setValue] = useState('');
  const [touched, setTouched] = useState(false);
  const [submitted, setSubmitted] = useState<string | null>(null);
  const invalid = touched && value.trim().length < 10;
  return <form className="textarea-doc-form" onSubmit={(event) => {
    event.preventDefault();
    setTouched(true);
    if (value.trim().length < 10) return;
    setSubmitted(String(new FormData(event.currentTarget).get('message')));
  }} onReset={() => { setValue(''); setTouched(false); setSubmitted(null); }}>
    <TextArea label="상담 문의" labelOption="sustain" placeholder="궁금한 점을 열 글자 이상 남겨주세요" name="message"
      value={value} onChange={(event) => { setValue(event.target.value); setSubmitted(null); }}
      onBlur={() => setTouched(true)} onInvalid={() => setTouched(true)}
      required minLength={10} maxLength={200} aria-describedby={counterId} hasError={invalid}
      help={invalid ? '앞뒤 공백을 빼고 열 글자 이상 입력해주세요.' : '10자 이상, 최대 200자까지 입력할 수 있어요.'} />
    <p className="textarea-doc-counter" id={counterId}>{value.length} / 200자</p>
    <div className="textarea-doc-form-actions"><Button type="reset" size="medium" variant="weak" color="dark">문의 초기화</Button><Button type="submit" size="medium">문의 확인</Button></div>
    <div className="textarea-doc-result" role="status"><span>확인한 문의</span><p>{submitted ?? '—'}</p></div>
  </form>;
}

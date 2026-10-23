import { useState } from 'react';
import { TextArea } from '../../../../components/text-area';
import type { TextAreaLabelOption, TextAreaVariant } from '../../../../components/text-area';
import { Button } from '../../../../components/button';
import { Preview } from '../../../components/Preview';

export function Playground() {
  const [value, setValue] = useState('');
  const [variant, setVariant] = useState<TextAreaVariant>('box');
  const [labelOption, setLabelOption] = useState<TextAreaLabelOption>('sustain');
  const [fixed, setFixed] = useState(false);
  const [state, setState] = useState('default');
  const [submitted, setSubmitted] = useState<string | null>(null);
  return <div className="textarea-doc">
    <Preview title="Textarea" caption="줄을 바꾸거나 긴 내용을 붙여 넣어보세요">
      <form className="textarea-doc-playground" onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(String(new FormData(event.currentTarget).get('request') ?? '제출에서 제외됨'));
      }} onReset={() => { setValue(''); setSubmitted(null); }}>
        <div className="textarea-doc-heading"><span>OUR WEDDING</span><h3>어떤 하루를 꿈꾸고 있나요?</h3><p>원하는 분위기와 궁금한 점을 남겨주세요.</p></div>
        <TextArea label="상담 요청 사항" labelOption={labelOption} variant={variant} placeholder="예식 분위기나 상담하고 싶은 내용을 적어주세요"
          name="request" required value={value} onChange={(event) => setValue(event.target.value)} minHeight={120} height={fixed ? 200 : undefined}
          disabled={state === 'disabled'} readOnly={state === 'readonly'} hasError={state === 'error'}
          help={state === 'error' ? '상담에 필요한 내용을 조금 더 자세히 적어주세요.' : 'Enter로 줄을 바꿀 수 있어요.'} />
        <div className="textarea-doc-form-actions"><Button type="reset" size="medium" color="dark" variant="weak">초기화</Button><Button type="submit" size="medium" disabled={state === 'disabled' || state === 'error'}>내용 확인</Button></div>
        <div className="textarea-doc-result" role="status"><span>확인한 내용</span><p>{submitted ?? '—'}</p></div>
      </form>
    </Preview>
    <div className="textarea-doc-controls">
      <label>형태<select aria-label="형태" value={variant} onChange={(event) => setVariant(event.target.value as TextAreaVariant)}>{['box', 'line', 'big', 'hero'].map((item) => <option key={item}>{item}</option>)}</select></label>
      <label>높이<select aria-label="높이 방식" value={fixed ? 'fixed' : 'auto'} onChange={(event) => setFixed(event.target.value === 'fixed')}><option value="auto">자동 조절</option><option value="fixed">고정 · 200px</option></select></label>
      <label>라벨<select aria-label="라벨 표시" value={labelOption} onChange={(event) => setLabelOption(event.target.value as TextAreaLabelOption)}><option value="sustain">sustain · 항상 표시</option><option value="appear">appear · 값이 있을 때</option></select></label>
      <label>상태<select aria-label="상태" value={state} onChange={(event) => setState(event.target.value)}><option value="default">기본</option><option value="error">오류</option><option value="disabled">비활성화</option><option value="readonly">읽기 전용</option></select></label>
    </div>
    <pre className="textarea-doc-code"><code>{`<TextArea
  label="상담 요청 사항" placeholder="상담하고 싶은 내용을 적어주세요"
  variant="${variant}" labelOption="${labelOption}"
  value={request} onChange={(event) => setRequest(event.target.value)}
  minHeight={120}${fixed ? '\n  height={200}' : ''}
  help="${state === 'error' ? '상담에 필요한 내용을 조금 더 자세히 적어주세요.' : 'Enter로 줄을 바꿀 수 있어요.'}"${state === 'error' ? '\n  hasError' : state === 'disabled' ? '\n  disabled' : state === 'readonly' ? '\n  readOnly' : ''}
  name="request" required
/>`}</code></pre>
  </div>;
}

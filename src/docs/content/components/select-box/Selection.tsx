import { useState } from 'react';
import { SelectBox } from '../../../../components/select-box';
import { Button } from '../../../../components/button';

export function Selection() {
  const [values, setValues] = useState(['photo']);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState('—');
  return <div className="select-box-doc select-box-doc-stack">
    <div>
      <h3 className="select-box-doc-label">단일 선택 · single</h3>
      <p className="select-box-doc-intro">여러 옵션 중 하나만 선택해요. 선택한 항목을 다시 눌러도 해제되지 않아요. defaultValue로 초기값을 지정하거나 value와 onChange로 상태를 관리하세요.</p>
      <form onSubmit={(event) => { event.preventDefault(); setSubmitted(String(new FormData(event.currentTarget).get('space') ?? '선택 없음')); }}>
        <SelectBox defaultValue="indoor" name="space" aria-label="예식 공간"><SelectBox.Item value="indoor" label="실내 예식" /><SelectBox.Item value="outdoor" label="야외 예식" /></SelectBox>
        <div className="select-box-doc-actions"><Button type="reset" size="small" color="light">초기화</Button><Button type="submit" size="small">공간 확인</Button></div>
        <p className="select-box-doc-feedback" role="status">제출한 값: {submitted}</p>
      </form>
      <pre className="select-box-doc-code"><code>{`<SelectBox defaultValue="indoor" aria-label="예식 공간">
  <SelectBox.Item value="indoor" label="실내 예식" />
  <SelectBox.Item value="outdoor" label="야외 예식" />
</SelectBox>`}</code></pre>
    </div>
    <div>
      <h3 className="select-box-doc-label">다중 선택 · multiple</h3>
      <p className="select-box-doc-intro" id="select-box-limit-hint">필요한 서비스를 최대 2개 선택해주세요. 한도에 도달해도 선택한 항목을 해제할 수 있어요.</p>
      <SelectBox type="multiple" value={values} onChange={(next) => { setValues(next); setMessage(''); }} maxSelected={2}
        onLimitReached={(max) => setMessage(`최대 ${max}개까지 선택할 수 있어요. 다른 항목을 먼저 해제해주세요.`)} aria-label="추가 서비스" aria-describedby="select-box-limit-hint">
        <SelectBox.Item value="photo" label="본식 사진" /><SelectBox.Item value="video" label="본식 영상" /><SelectBox.Item value="snap" label="스냅 촬영" />
      </SelectBox>
      <p className="select-box-doc-feedback" role="status">{message || `${values.length} / 2개 선택`}</p>
      <pre className="select-box-doc-code"><code>{`const [values, setValues] = useState(['photo']);

<SelectBox type="multiple" value={values} onChange={setValues}
  maxSelected={2} onLimitReached={() => setMessage('최대 2개까지 선택할 수 있어요.')}
  aria-label="추가 서비스">
  <SelectBox.Item value="photo" label="본식 사진" />
  <SelectBox.Item value="video" label="본식 영상" />
  <SelectBox.Item value="snap" label="스냅 촬영" />
</SelectBox>`}</code></pre>
    </div>
    <div>
      <h3 className="select-box-doc-label">선택 표시 숨김 · hideControl</h3>
      <p className="select-box-doc-intro">테두리로 선택을 구분해요. 표시를 숨겨도 입력의 단일·다중 선택 방식은 유지돼요. 선택할 수 있는 개수를 함께 안내하세요.</p>
      <p className="select-box-doc-hint" id="select-box-none-hint">예산 범위를 하나 선택해주세요.</p>
      <SelectBox hideControl columns={3} defaultValue="standard" aria-label="예산 범위" aria-describedby="select-box-none-hint">
        <SelectBox.Item value="simple" label="실속형" /><SelectBox.Item value="standard" label="기본형" /><SelectBox.Item value="premium" label="프리미엄" />
      </SelectBox>
    </div>
  </div>;
}

import { useId, useState } from 'react';
import { Checkbox } from '../../../../components/checkbox';

export function Radio() {
  const name = useId();
  const [selected, setSelected] = useState('morning');

  return (
    <div className="checkbox-doc">
      <p className="checkbox-doc-intro">체크 표시 형태로 하나만 고르게 하려면 inputType="radio"를 사용해요. 같은 name을 지정하고 value별 checked를 관리하세요. 방향키로 항목을 이동하고 선택할 수 있어요.</p>
      <fieldset className="checkbox-doc-fieldset">
        <legend>상담 희망 시간</legend>
        {[['morning', '오전'], ['afternoon', '오후'], ['evening', '저녁']].map(([value, label]) => <label key={value} className="checkbox-doc-option"><Checkbox.Circle inputType="radio" name={name} value={value} checked={selected === value} onChange={(event) => setSelected(event.currentTarget.value)} />{label}</label>)}
      </fieldset>
      <pre className="checkbox-doc-code"><code>{`const [selected, setSelected] = useState('morning');

<fieldset>
  <legend>상담 희망 시간</legend>
  {[
    ['morning', '오전'],
    ['afternoon', '오후'],
    ['evening', '저녁'],
  ].map(([value, label]) => (
    <Checkbox.Circle
      key={value}
      inputType="radio"
      name="consultation-time"
      value={value}
      checked={selected === value}
      onChange={(event) => setSelected(event.currentTarget.value)}
      aria-label={label}
    />
  ))}
</fieldset>`}</code></pre>
    </div>
  );
}

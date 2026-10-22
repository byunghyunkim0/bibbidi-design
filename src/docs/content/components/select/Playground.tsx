import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { Select } from '../../../../components/select';
import type { SelectSize } from '../../../../components/select';
import { Button } from '../../../../components/button';
import { Preview } from '../../../components/Preview';
import { regions } from './examples';

export function Playground() {
  const [multiple, setMultiple] = useState(false);
  const [value, setValue] = useState('');
  const [values, setValues] = useState<string[]>([]);
  const [size, setSize] = useState<SelectSize>('large');
  const [state, setState] = useState('default');
  const [prefix, setPrefix] = useState(true);
  const [submitted, setSubmitted] = useState<string | null>(null);
  const selection = multiple ? { multiple: true as const, value: values, onChange: setValues } : { value, onChange: setValue };
  return <div className="select-doc">
    <Preview title="Select" caption="지역을 고르고 선택값을 확인해보세요">
      <form className="select-doc-playground" onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget).getAll('region');
        setSubmitted(regions.filter((option) => data.includes(option.value)).map((option) => option.label).join(', ') || '선택 없음');
      }} onReset={() => { setValue(''); setValues([]); setSubmitted(null); }}>
        <div className="select-doc-heading"><span>OUR WEDDING</span><h3>어디서 시작할까요?</h3><p>두 사람의 하루를 함께할 지역을 골라요.</p></div>
        <Select key={multiple ? 'multiple' : 'single'} {...selection} options={regions} label="예식 지역" placeholder="마음에 두고 있는 지역 선택"
          description={multiple ? '관심 있는 지역을 모두 선택해주세요.' : '예식을 진행할 지역을 하나 선택해주세요.'}
          prefix={prefix ? <MapPin /> : undefined} size={size} disabled={state === 'disabled'} readOnly={state === 'readonly'}
          error={state === 'invalid' ? '예약 가능한 지역을 다시 확인해주세요.' : undefined} name="region" required />
        <div className="select-doc-actions"><Button type="reset" variant="weak" color="dark" size="medium">초기화</Button><Button type="submit" size="medium" disabled={state === 'disabled'}>선택 확인</Button></div>
        <p className="select-doc-selection" role="status">확인한 지역 <strong>{submitted ?? '—'}</strong></p>
      </form>
    </Preview>
    <div className="select-doc-controls">
      <label>선택 방식<select aria-label="선택 방식" value={multiple ? 'multiple' : 'single'} onChange={(event) => { setMultiple(event.target.value === 'multiple'); setSubmitted(null); }}><option value="single">single · 단일 선택</option><option value="multiple">multiple · 다중 선택</option></select></label>
      <label>크기<select aria-label="크기" value={size} onChange={(event) => setSize(event.target.value as SelectSize)}><option value="large">large</option><option value="medium">medium</option></select></label>
      <label>상태<select aria-label="상태" value={state} onChange={(event) => setState(event.target.value)}><option value="default">기본</option><option value="invalid">오류</option><option value="disabled">비활성화</option><option value="readonly">읽기 전용</option></select></label>
      <label className="select-doc-check"><input type="checkbox" checked={prefix} onChange={(event) => setPrefix(event.target.checked)} />앞쪽 아이콘</label>
    </div>
    <pre className="select-doc-code"><code>{`<Select${multiple ? '\n  multiple' : ''}
  label="예식 지역" placeholder="지역 선택"
  options={regions}
  value={${multiple ? 'values' : 'value'}} onChange={${multiple ? 'setValues' : 'setValue'}}
  size="${size}"${prefix ? '\n  prefix={<MapPin />}' : ''}${state === 'disabled' ? '\n  disabled' : state === 'readonly' ? '\n  readOnly' : state === 'invalid' ? '\n  error="예약 가능한 지역을 다시 확인해주세요."' : ''}
  name="region" required
/>`}</code></pre>
  </div>;
}

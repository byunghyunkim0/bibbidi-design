import { useState } from 'react';
import { CalendarDays, Camera, Flower2 } from 'lucide-react';
import { SelectBox } from '../../../../components/select-box';
import type { SelectBoxColumns } from '../../../../components/select-box';
import { Button } from '../../../../components/button';
import { Preview } from '../../../components/Preview';

const options = [
  { value: 'venue', label: '웨딩홀', description: '예식 공간을 찾아요', Icon: CalendarDays },
  { value: 'studio', label: '스튜디오', description: '둘만의 순간을 담아요', Icon: Camera },
  { value: 'flower', label: '플라워', description: '취향에 맞는 꽃을 골라요', Icon: Flower2 },
];

export function Playground() {
  const [multiple, setMultiple] = useState(false);
  const [single, setSingle] = useState('venue');
  const [values, setValues] = useState(['venue']);
  const [columns, setColumns] = useState<SelectBoxColumns>(1);
  const [disabled, setDisabled] = useState(false);
  const [hideControl, setHideControl] = useState(false);
  const [description, setDescription] = useState(true);
  const [prefix, setPrefix] = useState(true);
  const [submitted, setSubmitted] = useState<string | null>(null);
  const selected = multiple ? values : [single];
  const selectionProps = multiple
    ? { type: 'multiple' as const, value: values, onChange: setValues }
    : { type: 'single' as const, value: single, onChange: setSingle };

  return (
    <div className="select-box-doc">
      <Preview title="SelectBox" caption="옵션을 선택한 뒤 확인 버튼으로 선택값을 반영해보세요">
        <form className="select-box-doc-playground" onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(options.filter((item) => selected.includes(item.value)).map((item) => item.label).join(', ') || '선택 없음');
        }}>
          <span className="select-box-doc-example-title" id="select-box-playground-label">어떤 준비를 시작할까요?</span>
          <p className="select-box-doc-hint" id="select-box-playground-hint">{multiple ? '함께 준비할 항목을 모두 선택해주세요.' : '먼저 준비할 항목을 하나 선택해주세요.'}</p>
          <SelectBox key={multiple ? 'multiple' : 'single'} {...selectionProps} columns={columns} disabled={disabled} hideControl={hideControl}
            name="preparation" aria-labelledby="select-box-playground-label" aria-describedby="select-box-playground-hint">
            {options.map(({ value, label, description: detail, Icon }) => <SelectBox.Item key={value} value={value} label={label} description={description ? detail : undefined} prefix={prefix ? <Icon /> : undefined} />)}
          </SelectBox>
          <Button type="submit" size="medium" disabled={disabled}>선택 확인</Button>
          <p className="select-box-doc-selection" role="status">확인한 항목 <strong>{submitted ?? '—'}</strong></p>
        </form>
      </Preview>
      <div className="select-box-doc-controls">
        <label>선택 방식<select value={multiple ? 'multiple' : 'single'} onChange={(event) => { setMultiple(event.target.value === 'multiple'); setSubmitted(null); }}><option value="single">single · 단일 선택</option><option value="multiple">multiple · 다중 선택</option></select></label>
        <label>열 수<select value={columns} onChange={(event) => setColumns(Number(event.target.value) as SelectBoxColumns)}><option value={1}>1열</option><option value={2}>2열</option><option value={3}>3열</option></select></label>
        <label className="select-box-doc-check"><input type="checkbox" checked={hideControl} onChange={(event) => setHideControl(event.target.checked)} />선택 표시 숨김</label>
        <label className="select-box-doc-check"><input type="checkbox" checked={prefix} onChange={(event) => setPrefix(event.target.checked)} />아이콘</label>
        <label className="select-box-doc-check"><input type="checkbox" checked={description} onChange={(event) => setDescription(event.target.checked)} />설명</label>
        <label className="select-box-doc-check"><input type="checkbox" checked={disabled} onChange={(event) => setDisabled(event.target.checked)} />비활성화</label>
      </div>
      <pre className="select-box-doc-code"><code>{`<SelectBox${multiple ? '\n  type="multiple"' : ''}
  value={${multiple ? 'values' : 'value'}} onChange={${multiple ? 'setValues' : 'setValue'}}
  columns={${columns}}${hideControl ? '\n  hideControl' : ''}${disabled ? '\n  disabled' : ''}
  name="preparation" aria-label="준비 항목"
>
  <SelectBox.Item value="venue" label="웨딩홀"${description ? '\n    description="예식 공간을 찾아요"' : ''}${prefix ? '\n    prefix={<CalendarDays />}' : ''} />
  <SelectBox.Item value="studio" label="스튜디오" />
  <SelectBox.Item value="flower" label="플라워" />
</SelectBox>`}</code></pre>
    </div>
  );
}

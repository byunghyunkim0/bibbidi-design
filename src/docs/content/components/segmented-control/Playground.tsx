import { useState } from 'react';
import { SegmentedControl } from '../../../../components/segmented-control';
import type { SegmentedControlAlignment, SegmentedControlSize } from '../../../../components/segmented-control';
import { Preview } from '../../../components/Preview';

const options = [
  { value: 'all', label: '전체' },
  { value: 'upcoming', label: '진행 중' },
  { value: 'done', label: '완료' },
];

export function Playground() {
  const [value, setValue] = useState('all');
  const [size, setSize] = useState<SegmentedControlSize>('small');
  const [alignment, setAlignment] = useState<SegmentedControlAlignment>('fixed');
  const [disabled, setDisabled] = useState(false);

  return (
    <div className="segmented-doc">
      <Preview title="SegmentedControl" caption="항목을 선택하고 크기와 배치를 바꿔보세요">
        <div className="segmented-doc-playground">
          <span className="segmented-doc-example-title" id="segmented-playground-label">준비 일정</span>
          <SegmentedControl value={value} onChange={setValue} size={size} alignment={alignment} disabled={disabled} aria-labelledby="segmented-playground-label">
            {options.map((option) => <SegmentedControl.Item key={option.value} value={option.value}>{option.label}</SegmentedControl.Item>)}
          </SegmentedControl>
          <p className="segmented-doc-selection" role="status">선택한 옵션 <strong>{options.find((option) => option.value === value)?.label}</strong></p>
        </div>
      </Preview>
      <div className="segmented-doc-controls">
        <label>크기<select value={size} onChange={(event) => setSize(event.target.value as SegmentedControlSize)}><option>small</option><option>large</option></select></label>
        <label>배치<select value={alignment} onChange={(event) => setAlignment(event.target.value as SegmentedControlAlignment)}><option>fixed</option><option>fluid</option></select></label>
        <label className="segmented-doc-check"><input type="checkbox" checked={disabled} onChange={(event) => setDisabled(event.target.checked)} />비활성화</label>
      </div>
      <pre className="segmented-doc-code"><code>{`<SegmentedControl
  value={value} onChange={setValue}
  size="${size}" alignment="${alignment}"${disabled ? '\n  disabled' : ''}
  aria-label="준비 일정"
>
  <SegmentedControl.Item value="all">전체</SegmentedControl.Item>
  <SegmentedControl.Item value="upcoming">진행 중</SegmentedControl.Item>
  <SegmentedControl.Item value="done">완료</SegmentedControl.Item>
</SegmentedControl>`}</code></pre>
    </div>
  );
}

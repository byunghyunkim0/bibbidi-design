import { useState } from 'react';
import { Checkbox } from '../../../../components/checkbox';
import { Preview } from '../../../components/Preview';

export function Playground() {
  const [checked, setChecked] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [variant, setVariant] = useState<'circle' | 'line'>('circle');
  const [size, setSize] = useState(24);
  const Control = variant === 'circle' ? Checkbox.Circle : Checkbox.Line;

  return (
    <div className="checkbox-doc">
      <Preview title="Checkbox" caption="체크박스나 문구를 눌러 선택을 바꿔보세요">
        <div className="checkbox-doc-playground">
          <label className="checkbox-doc-option">
            <Control checked={checked} onCheckedChange={setChecked} disabled={disabled} size={size} aria-labelledby="checkbox-preview-label" aria-describedby="checkbox-preview-description" />
            <span><strong id="checkbox-preview-label">관심 있는 웨딩홀만 보기</strong><span id="checkbox-preview-description" className="checkbox-doc-description">저장해 둔 웨딩홀을 모아서 확인해요.</span></span>
          </label>
          <p className="checkbox-doc-selection">현재 상태 <strong>{checked ? '선택됨' : '선택 안 됨'}</strong></p>
        </div>
      </Preview>
      <div className="checkbox-doc-controls">
        <label>형태<select value={variant} onChange={(event) => setVariant(event.target.value as 'circle' | 'line')}><option value="circle">Circle</option><option value="line">Line</option></select></label>
        <label>크기<select value={size} onChange={(event) => setSize(Number(event.target.value))}>{[20, 24, 32].map((value) => <option key={value} value={value}>{value}px</option>)}</select></label>
        <label><input type="checkbox" checked={checked} onChange={(event) => setChecked(event.target.checked)} />선택됨</label>
        <label><input type="checkbox" checked={disabled} onChange={(event) => setDisabled(event.target.checked)} />비활성화</label>
      </div>
      <pre className="checkbox-doc-code"><code>{`const [checked, setChecked] = useState(${checked});

<Checkbox.${variant === 'circle' ? 'Circle' : 'Line'}
  checked={checked}
  onCheckedChange={setChecked}${size === 24 ? '' : `\n  size={${size}}`}${disabled ? '\n  disabled' : ''}
  aria-label="관심 있는 웨딩홀만 보기"
/>`}</code></pre>
    </div>
  );
}

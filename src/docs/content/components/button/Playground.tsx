import { useState } from 'react';
import { Button } from '../../../../components/button';
import type { ButtonColor, ButtonSize, ButtonVariant } from '../../../../components/button';
import { Preview } from '../../../components/Preview';

export function Playground() {
  const [color, setColor] = useState<ButtonColor>('primary');
  const [variant, setVariant] = useState<ButtonVariant>('fill');
  const [size, setSize] = useState<ButtonSize>('xlarge');
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [count, setCount] = useState(0);
  const code = `<Button color="${color}" variant="${variant}" size="${size}"${loading ? ' loading' : ''}${disabled ? ' disabled' : ''}>\n  계속하기\n</Button>`;

  return (
    <div className="button-doc">
      <Preview title="Button" caption="옵션을 바꾸고 버튼을 눌러보세요">
        <div className={`button-doc-playground${color === 'light' ? ' button-doc-on-dark' : ''}`}>
          <Button color={color} variant={variant} size={size} loading={loading} disabled={disabled} onClick={() => setCount((value) => value + 1)}>계속하기</Button>
          <span className="button-doc-click-status" role="status">{count ? `${count}번 실행했어요` : '실행할 준비가 됐어요'}</span>
        </div>
      </Preview>
      <div className="button-doc-controls">
        <label>색상<select value={color} onChange={(event) => setColor(event.target.value as ButtonColor)}>{['primary', 'dark', 'danger', 'light'].map((value) => <option key={value}>{value}</option>)}</select></label>
        <label>스타일<select value={variant} onChange={(event) => setVariant(event.target.value as ButtonVariant)}><option>fill</option><option>weak</option></select></label>
        <label>크기<select value={size} onChange={(event) => setSize(event.target.value as ButtonSize)}>{['small', 'medium', 'large', 'xlarge'].map((value) => <option key={value}>{value}</option>)}</select></label>
        <label className="button-doc-check"><input type="checkbox" checked={loading} onChange={(event) => setLoading(event.target.checked)} />로딩</label>
        <label className="button-doc-check"><input type="checkbox" checked={disabled} onChange={(event) => setDisabled(event.target.checked)} />비활성화</label>
      </div>
      <pre className="button-doc-code"><code>{code}</code></pre>
    </div>
  );
}

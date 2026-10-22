import { useState } from 'react';
import { Badge } from '../../../../components/badge';
import type { BadgeColor, BadgeSize, BadgeVariant } from '../../../../components/badge';
import { Preview } from '../../../components/Preview';
import { colors, sizes, variants } from './badge-data';

export function Playground() {
  const [color, setColor] = useState<BadgeColor>('primary');
  const [variant, setVariant] = useState<BadgeVariant>('weak');
  const [size, setSize] = useState<BadgeSize>('small');
  const [label, setLabel] = useState('추천');
  const code = `<Badge color="${color}" variant="${variant}" size="${size}">\n  {${JSON.stringify(label)}}\n</Badge>`;

  return (
    <div className="badge-doc">
      <Preview title="Badge" caption="색상, 스타일, 크기와 문구를 바꿔보세요">
        <div className="badge-doc-playground">
          <Badge color={color} variant={variant} size={size}>{label}</Badge>
        </div>
      </Preview>
      <div className="badge-doc-controls">
        <label>색상<select value={color} onChange={(event) => setColor(event.target.value as BadgeColor)}>{colors.map(({ value }) => <option key={value}>{value}</option>)}</select></label>
        <label>스타일<select value={variant} onChange={(event) => setVariant(event.target.value as BadgeVariant)}>{variants.map((value) => <option key={value}>{value}</option>)}</select></label>
        <label>크기<select value={size} onChange={(event) => setSize(event.target.value as BadgeSize)}>{sizes.map((value) => <option key={value}>{value}</option>)}</select></label>
        <label>문구<input value={label} onChange={(event) => setLabel(event.target.value)} /></label>
      </div>
      <pre className="badge-doc-code"><code>{code}</code></pre>
    </div>
  );
}

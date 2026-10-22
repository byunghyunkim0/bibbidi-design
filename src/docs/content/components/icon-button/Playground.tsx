import { useState } from 'react';
import { Heart, Search, Settings, X } from 'lucide-react';
import { IconButton } from '../../../../components/icon-button';
import type { IconButtonVariant } from '../../../../components/icon-button';
import { Preview } from '../../../components/Preview';

const icons = { search: Search, heart: Heart, settings: Settings, close: X };
const labels = { search: '검색하기', heart: '즐겨찾기 추가', settings: '설정 열기', close: '닫기' };
const palettes = {
  neutral: { color: 'var(--color-fg-neutral)', bgColor: 'var(--color-bg-neutral-weak)' },
  brand: { color: 'var(--color-fg-on-brand)', bgColor: 'var(--color-bg-brand-solid)' },
  danger: { color: 'var(--color-fg-critical)', bgColor: 'var(--color-bg-critical-weak)' },
};
export function Playground() {
  const [variant, setVariant] = useState<IconButtonVariant>('clear');
  const [icon, setIcon] = useState<keyof typeof icons>('search');
  const [palette, setPalette] = useState<keyof typeof palettes>('neutral');
  const [size, setSize] = useState(24);
  const [disabled, setDisabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);
  const Glyph = icons[icon];
  return <div className="icon-button-doc">
    <Preview title="IconButton" caption="옵션을 바꾸고 아이콘 버튼을 눌러보세요">
      <div className="icon-button-doc-playground">
        <div className="icon-button-doc-target"><IconButton icon={<Glyph />} aria-label={labels[icon]} variant={variant} iconSize={size} {...palettes[palette]} disabled={disabled} loading={loading} onClick={() => setCount((n) => n + 1)} /></div>
        <span role="status">실행 횟수: {count}</span>
      </div>
    </Preview>
    <div className="icon-button-doc-controls">
      <label>스타일<select value={variant} onChange={(e) => setVariant(e.target.value as IconButtonVariant)}><option>clear</option><option>fill</option><option>border</option></select></label>
      <label>아이콘<select value={icon} onChange={(e) => setIcon(e.target.value as keyof typeof icons)}>{Object.keys(icons).map((key) => <option key={key}>{key}</option>)}</select></label>
      <label>색상<select value={palette} onChange={(e) => setPalette(e.target.value as keyof typeof palettes)}>{Object.keys(palettes).map((key) => <option key={key}>{key}</option>)}</select></label>
      <label>아이콘 크기<select value={size} onChange={(e) => setSize(Number(e.target.value))}>{[16, 20, 24, 32].map((n) => <option key={n} value={n}>{n}px</option>)}</select></label>
      <label className="icon-button-doc-check"><input type="checkbox" checked={disabled} onChange={(e) => setDisabled(e.target.checked)} />비활성화</label>
      <label className="icon-button-doc-check"><input type="checkbox" checked={loading} onChange={(e) => setLoading(e.target.checked)} />로딩</label>
    </div>
    <pre className="icon-button-doc-code"><code>{`<IconButton\n  icon={<${Glyph.displayName ?? 'Search'} />}\n  aria-label="${labels[icon]}"\n  variant="${variant}"\n  iconSize={${size}}${palette !== 'neutral' ? `\n  color="${palettes[palette].color}"\n  bgColor="${palettes[palette].bgColor}"` : ''}${disabled ? '\n  disabled' : ''}${loading ? '\n  loading' : ''}\n  onClick={handleClick}\n/>`}</code></pre>
  </div>;
}

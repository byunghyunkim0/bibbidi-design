import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { ColorDefinition } from './color-data';

export function ColorSwatches({ colors, label }: { colors: ColorDefinition[]; label: string }) {
  const [copied, setCopied] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  async function copyColor(color: ColorDefinition) {
    try {
      await navigator.clipboard.writeText(color.hex);
      setCopied(color.name);
      setMessage(`${color.name} ${color.hex}를 복사했어요.`);
    } catch {
      setCopied(null);
      setMessage(`복사하지 못했어요. 색상 값 ${color.hex}를 직접 선택해 복사해 주세요.`);
    }
  }

  return (
    <div className="colors-doc-swatches">
      <ul className="colors-doc-grid" aria-label={label}>
        {colors.map((color) => (
          <li key={color.name}>
            <div className="colors-doc-chip" aria-hidden="true" style={{ backgroundColor: `var(${color.cssVariable})` }} />
            <div className="colors-doc-card-content">
              <div className="colors-doc-card-heading">
                <h3>{color.name}</h3>
                <button type="button" className="colors-doc-copy" onClick={() => void copyColor(color)} aria-label={`${color.name} ${color.hex} 복사`} title="HEX 복사">
                  {copied === color.name ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
              <code className="colors-doc-hex">{color.hex}</code>
              <p>{color.description}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="colors-doc-copy-status" role="status">{message}</p>
    </div>
  );
}

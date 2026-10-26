import { useState } from 'react';
import { Loader, type LoaderSize, type LoaderType } from '../../../../components/loader';
import { Preview } from '../../../components/Preview';
import { sizes, types } from './loader-data';

export function Playground() {
  const [size, setSize] = useState<LoaderSize>('medium');
  const [type, setType] = useState<LoaderType>('primary');
  const [label, setLabel] = useState('우리의 웨딩 정보를\n불러오고 있어요');
  const [showLabel, setShowLabel] = useState(true);

  return (
    <div className="loader-doc">
      <Preview title="Loader" caption="크기, 타입, 레이블을 바꿔보세요" status={`${size} · ${type}`}>
        <div className="loader-doc-playground" data-dark={type === 'light' || undefined}>
          <Loader size={size} type={type} label={showLabel ? label : undefined} />
        </div>
      </Preview>
      <div className="loader-doc-controls">
        <label>크기<select value={size} onChange={(event) => setSize(event.target.value as LoaderSize)}>{sizes.map((value) => <option key={value}>{value}</option>)}</select></label>
        <label>타입<select value={type} onChange={(event) => setType(event.target.value as LoaderType)}>{types.map((value) => <option key={value}>{value}</option>)}</select></label>
        <label className="loader-doc-check"><input type="checkbox" checked={showLabel} onChange={(event) => setShowLabel(event.target.checked)} />레이블 표시</label>
        <label className="loader-doc-label-control">레이블<textarea rows={2} value={label} disabled={!showLabel} onChange={(event) => setLabel(event.target.value)} /></label>
      </div>
      <pre className="loader-doc-code"><code>{`<Loader\n  size="${size}"\n  type="${type}"${showLabel && label.trim() ? `\n  label={${JSON.stringify(label)}}` : ''}\n/>`}</code></pre>
    </div>
  );
}

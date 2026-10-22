import { useState } from 'react';
import type { ScrollFogPlacement } from '../../../../components/scroll-fog';
import { Preview } from '../../../components/Preview';
import { ScrollExample } from './examples/ScrollExample';

const placements = {
  vertical: ['top', 'bottom'], horizontal: ['left', 'right'], all: ['top', 'bottom', 'left', 'right'],
  top: ['top'], bottom: ['bottom'], left: ['left'], right: ['right'],
} satisfies Record<string, ScrollFogPlacement[]>;

export function Playground() {
  const [direction, setDirection] = useState<keyof typeof placements>('vertical');
  const [size, setSize] = useState(20);
  const [surface, setSurface] = useState<'default' | 'basement' | 'brand'>('default');
  const [hideScrollBar, setHideScrollBar] = useState(false);
  const placement: ScrollFogPlacement[] = placements[direction];
  const padding = (edge: ScrollFogPlacement) => placement.includes(edge) ? size : 16;
  const horizontal = placement.some((edge) => edge === 'left' || edge === 'right');
  const vertical = placement.some((edge) => edge === 'top' || edge === 'bottom');
  const layout = horizontal ? vertical
    ? ", display: 'grid', gridTemplateColumns: 'repeat(4, 220px)', gap: 12, width: 'max-content'"
    : ", display: 'flex', gap: 12, width: 'max-content'" : '';

  return (
    <div className="scroll-fog-doc">
      <Preview title="Scroll Fog" caption="스크롤하고 준비 항목을 눌러보세요" status={`${size}px · ${direction}`}>
        <div className="scroll-fog-doc-playground"><ScrollExample placement={placement} size={size} surface={surface} hideScrollBar={hideScrollBar} /></div>
      </Preview>
      <div className="scroll-fog-doc-controls">
        <label>방향<select value={direction} onChange={(event) => setDirection(event.target.value as keyof typeof placements)}>
          <option value="vertical">상단 + 하단</option><option value="horizontal">좌측 + 우측</option><option value="all">네 방향</option>
          <option value="top">상단</option><option value="bottom">하단</option><option value="left">좌측</option><option value="right">우측</option>
        </select></label>
        <label>페이드 깊이<select value={size} onChange={(event) => setSize(Number(event.target.value))}>
          {[20, 40, 60, 80].map((depth) => <option key={depth} value={depth}>{depth}px</option>)}
        </select></label>
        <label>배경<select value={surface} onChange={(event) => setSurface(event.target.value as typeof surface)}>
          <option value="default">기본 레이어</option><option value="basement">베이스먼트</option><option value="brand">브랜드</option>
        </select></label>
        <label className="scroll-fog-doc-check"><input type="checkbox" checked={hideScrollBar} onChange={(event) => setHideScrollBar(event.target.checked)} />스크롤바 숨김</label>
      </div>
      <pre className="scroll-fog-doc-code"><code>{`<div style={{ height: 280 }}>
  <ScrollFog
    placement={[${placement.map((edge) => `'${edge}'`).join(', ')}]}
    size={${size}}${hideScrollBar ? '\n    hideScrollBar' : ''}
    role="region"
    aria-label="결혼 준비 체크리스트"
  >
    <div style={{ padding: '${padding('top')}px ${padding('right')}px ${padding('bottom')}px ${padding('left')}px'${layout} }}>
      {/* 스크롤할 콘텐츠 */}
    </div>
  </ScrollFog>
</div>`}</code></pre>
    </div>
  );
}

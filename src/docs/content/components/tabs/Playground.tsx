import { useState } from 'react';
import type { TabSize } from '../../../../components/tab';
import { Preview } from '../../../components/Preview';
import { categories, moreCategories, CategoryExample } from './examples/CategoryExample';

export function Playground() {
  const [size, setSize] = useState<TabSize>('large');
  const [fluid, setFluid] = useState(false);
  const [itemGap, setItemGap] = useState(0);
  const [redBean, setRedBean] = useState(true);
  const items = (fluid ? moreCategories : categories).map((item, index) => ({ ...item, redBean: redBean && index === 1 }));

  return (
    <div className="tab-doc">
      <Preview title="Tab" caption="탭을 선택해 콘텐츠 전환을 확인하세요">
        <div className="tab-doc-playground">
          <CategoryExample key={String(fluid)} items={items} size={size} fluid={fluid} itemGap={itemGap} />
        </div>
      </Preview>
      <div className="tab-doc-controls">
        <label>크기<select value={size} onChange={(event) => setSize(event.target.value as TabSize)}><option>small</option><option>large</option></select></label>
        <label>간격<select value={itemGap} onChange={(event) => setItemGap(Number(event.target.value))}>{[0, 8, 16, 24, 36].map((gap) => <option key={gap} value={gap}>{gap}px</option>)}</select></label>
        <label className="tab-doc-check"><input type="checkbox" checked={fluid} onChange={(event) => setFluid(event.target.checked)} />가로 스크롤</label>
        <label className="tab-doc-check"><input type="checkbox" checked={redBean} onChange={(event) => setRedBean(event.target.checked)} />업데이트 표시</label>
      </div>
      <pre className="tab-doc-code"><code>{`<Tab size="${size}"${fluid ? ' fluid' : ''}${itemGap ? ` itemGap={${itemGap}}` : ''}
  onChange={setSelected} aria-label="결혼 준비">
  <Tab.Item selected={selected === 0}>전체</Tab.Item>
  <Tab.Item selected={selected === 1}${redBean ? ' redBean' : ''}>웨딩홀</Tab.Item>
  <Tab.Item selected={selected === 2}>스드메</Tab.Item>${fluid ? '\n  {/* 나머지 카테고리 */}' : ''}
</Tab>`}</code></pre>
      <p className="tab-doc-note">선택값은 외부 상태로 관리해요. 콘텐츠는 별도로 렌더링하고 탭의 <code>aria-controls</code>와 패널의 <code>aria-labelledby</code>를 연결해요. 전체 코드는 API 탭에서 확인할 수 있어요.</p>
    </div>
  );
}

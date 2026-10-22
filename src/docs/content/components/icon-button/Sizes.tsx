import { Search } from 'lucide-react';
import { IconButton } from '../../../../components/icon-button';
export function Sizes() {
  return <div className="icon-button-doc">
    <p className="icon-button-doc-intro">아이콘은 기본 24px이며 iconSize로 조절해요. 클릭 영역은 아이콘에 여백 20px을 더한 정사각형이고 최소 44px을 유지해요. 작은 아이콘을 사용해도 클릭 영역은 줄어들지 않아요.</p>
    <div className="icon-button-doc-sizes">{[16, 20, 24, 32].map((size) => <div key={size}><div className="icon-button-doc-target"><IconButton icon={<Search />} aria-label={`${size}px 아이콘 검색`} iconSize={size} variant="border" /></div><code>{size}px 아이콘</code><span>{Math.max(44, size + 20)}px 클릭 영역</span></div>)}</div>
    <pre className="icon-button-doc-code"><code>{'<IconButton icon={<Search />} aria-label="검색하기" iconSize={20} />'}</code></pre>
  </div>;
}

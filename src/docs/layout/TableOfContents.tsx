import { ArrowDown, ExternalLink } from 'lucide-react';
import { docsConfig } from '../config';
import { FigmaMark } from '../components/FigmaMark';
import type { TocItem } from '../types';

type TableOfContentsProps = {
  items: TocItem[];
  activeId: string;
  onSelect: (item: TocItem) => void;
};

export function TableOfContents({ items, activeId, onSelect }: TableOfContentsProps) {
  return (
    <aside className="table-of-contents" aria-label="이 페이지의 목차">
      <span className="toc-title">이 페이지에서</span>
      <nav>
        {items.map((item) => (
          <button key={item.id} className={activeId === item.id ? 'is-active' : ''} onClick={() => onSelect(item)}>{item.title}</button>
        ))}
      </nav>
      <div className="toc-divider" />
      <a href={docsConfig.figmaUrl} target="_blank" rel="noreferrer"><FigmaMark />Figma에서 보기<ExternalLink size={12} /></a>
      <button className="back-to-top" onClick={() => onSelect({ id: 'overview', title: '개요', tab: 'overview' })}>맨 위로<ArrowDown size={12} /></button>
    </aside>
  );
}

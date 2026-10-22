import { useState } from 'react';
import type { RefObject } from 'react';
import { ChevronDown, Command, Component, Layers, Search, X } from 'lucide-react';
import { searchGroups } from '../registry';
import type { DocCategory } from '../types';

type SidebarProps = {
  slug: string;
  query: string;
  mobileOpen: boolean;
  searchRef: RefObject<HTMLInputElement | null>;
  onQueryChange: (query: string) => void;
  onNavigate: () => void;
};

export function Sidebar({ slug, query, mobileOpen, searchRef, onQueryChange, onNavigate }: SidebarProps) {
  const [collapsed, setCollapsed] = useState<DocCategory[]>([]);
  const results = searchGroups(query);

  function toggleGroup(id: DocCategory) {
    setCollapsed((old) => old.includes(id) ? old.filter((item) => item !== id) : [...old, id]);
  }

  return (
    <aside id="sidebar" className={`sidebar ${mobileOpen ? 'is-open' : ''}`}>
      <div className="sidebar-top">
        <div className="search-box">
          <Search size={16} />
          <input ref={searchRef} value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="문서 검색..." aria-label="문서 검색" />
          {query ? (
            <button aria-label="검색어 지우기" onClick={() => { onQueryChange(''); searchRef.current?.focus(); }}><X size={14} /></button>
          ) : <kbd><Command size={10} /> K</kbd>}
        </div>
      </div>
      <nav className="docs-nav" aria-label="디자인 시스템 문서">
        {results.map((group) => {
          if (group.pages.length === 0) return null;
          const expanded = !collapsed.includes(group.id) || !!query;
          return (
            <div className="nav-group" key={group.id}>
              <button className="nav-group-title" aria-expanded={expanded} aria-controls={`group-${group.id}`} onClick={() => toggleGroup(group.id)}>
                <span>{group.id === 'foundations' ? <Layers size={14} /> : <Component size={14} />}{group.title}</span>
                <ChevronDown size={13} className={expanded ? '' : 'is-collapsed'} />
              </button>
              {expanded && (
                <div id={`group-${group.id}`} className="nav-group-items">
                  {group.pages.map((page) => (
                    <a href={`#/${page.slug}`} key={page.slug} className={`nav-item ${slug === page.slug ? 'is-active' : ''}`} aria-current={slug === page.slug ? 'page' : undefined} onClick={onNavigate}>
                      <span>{page.title}</span>{slug === page.slug && <span className="nav-active-dot" />}
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        })}
        {results.every((group) => group.pages.length === 0) && (
          <div className="search-empty"><Search size={20} /><p>검색 결과가 없어요</p><span>다른 이름으로 검색해 보세요.</span></div>
        )}
      </nav>
      <div className="sidebar-footer">
        <span className="sidebar-copyright">Bibbidi Design System</span>
      </div>
    </aside>
  );
}

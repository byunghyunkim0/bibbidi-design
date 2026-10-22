import { useEffect, useState } from 'react';
import { getDocSections, getTableOfContents } from '../sections';
import { TableOfContents } from '../layout/TableOfContents';
import type { DocPage, DocTab, TocItem } from '../types';
import { DocSection } from './DocSection';
import { DocumentHeader } from './DocumentHeader';
import { DocumentPagination } from './DocumentPagination';
import { DocumentTabs } from './DocumentTabs';

type DocumentPageProps = { page: DocPage; previous?: DocPage; next?: DocPage };

export function DocumentPage({ page, previous, next }: DocumentPageProps) {
  const [tab, setTab] = useState<DocTab>('overview');
  const [activeId, setActiveId] = useState('overview');
  const [scrollTarget, setScrollTarget] = useState<string | null>(null);
  const sections = getDocSections(page);
  const toc = getTableOfContents(sections);

  // Scroll after React has mounted a section, including when its tab changes.
  useEffect(() => {
    if (!scrollTarget) return;
    if (scrollTarget === 'overview') window.scrollTo({ top: 0, behavior: 'smooth' });
    else document.getElementById(scrollTarget)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setScrollTarget(null);
  }, [scrollTarget, tab]);

  function selectTab(nextTab: DocTab) {
    setTab(nextTab);
    setActiveId(nextTab === 'overview' ? 'overview' : sections.api[0]?.id ?? 'overview');
  }

  function jump(item: TocItem) {
    setTab(item.tab);
    setActiveId(item.id);
    setScrollTarget(item.id);
  }

  return (
    <div className="page-layout">
      <main id="main-content" className="main-content" tabIndex={-1}>
        <DocumentHeader page={page} />
        <DocumentTabs tab={tab} onChange={selectTab} />
        <div id="document-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} tabIndex={0}>
          {sections[tab].map((section) => <DocSection key={section.id} section={section} page={page} />)}
        </div>
        <DocumentPagination previous={previous} next={next} />
        <footer className="page-footer"><span>© {new Date().getFullYear()} Bibbidi</span></footer>
      </main>
      <TableOfContents items={toc} activeId={activeId} onSelect={jump} />
    </div>
  );
}

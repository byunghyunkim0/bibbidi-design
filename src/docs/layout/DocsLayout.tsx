import { useEffect, useRef, useState } from 'react';
import type { DocPage } from '../types';
import { DocumentPage } from '../components/DocumentPage';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import '../styles/docs.css';

type DocsLayoutProps = { page: DocPage; previous?: DocPage; next?: DocPage };

export function DocsLayout({ page, previous, next }: DocsLayoutProps) {
  const [query, setQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  function closeNavigation() {
    setMobileOpen(false);
    setQuery('');
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setMobileOpen(true);
        window.requestAnimationFrame(() => searchRef.current?.focus());
      }
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('nav-open', mobileOpen);
    return () => document.body.classList.remove('nav-open');
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setQuery('');
  }, [page.slug]);

  return (
    <>
      <a className="skip-link" href="#main-content">본문으로 건너뛰기</a>
      <Header slug={page.slug} mobileOpen={mobileOpen} onToggleMenu={() => setMobileOpen(!mobileOpen)} />
      {mobileOpen && <button className="sidebar-overlay" aria-label="메뉴 닫기" onClick={() => setMobileOpen(false)} />}
      <Sidebar slug={page.slug} query={query} mobileOpen={mobileOpen} searchRef={searchRef} onQueryChange={setQuery} onNavigate={closeNavigation} />
      <DocumentPage key={page.slug} page={page} previous={previous} next={next} />
    </>
  );
}

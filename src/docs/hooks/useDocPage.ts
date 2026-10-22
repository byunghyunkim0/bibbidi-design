import { useEffect, useState } from 'react';
import { docsConfig } from '../config';
import { getPage, pages } from '../registry';

function slugFromHash() {
  const slug = window.location.hash.replace('#/', '');
  return getPage(slug) ? slug : docsConfig.defaultSlug;
}

export function useDocPage() {
  const [slug, setSlug] = useState(slugFromHash);
  // Resolve the definition on every render so content edits also update through HMR.
  const page = getPage(slug) ?? getPage(docsConfig.defaultSlug)!;

  useEffect(() => {
    const onHashChange = () => {
      // Let the browser handle the skip link without treating it as a document route.
      if (!window.location.hash.startsWith('#/')) return;
      setSlug(slugFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = `${page.title} · Bibbidi Design System`;
  }, [page.title]);

  const index = pages.findIndex((item) => item.slug === page.slug);
  return { page, previous: pages[index - 1], next: pages[index + 1] };
}

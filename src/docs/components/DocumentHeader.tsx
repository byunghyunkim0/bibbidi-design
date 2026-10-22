import { ChevronRight, Code2 } from 'lucide-react';
import { getGroup } from '../registry';
import type { DocPage } from '../types';

export function DocumentHeader({ page }: { page: DocPage }) {
  const group = getGroup(page);

  return (
    <>
      <div className="breadcrumb">
        <span>문서</span><ChevronRight size={12} /><span>{group.title}</span><ChevronRight size={12} /><span className="breadcrumb-current">{page.title}</span>
      </div>
      <section className="page-heading" id="overview">
        <div className="eyebrow">
          {group.eyebrow}
          {page.status !== 'ready' && <span className="draft-badge"><span />작성 예정</span>}
        </div>
        <h1>{page.title}<span className="heading-period">.</span></h1>
        {page.description && <p>{page.description}</p>}
        <div className="page-metadata"><span><Code2 size={14} />React</span><span className="metadata-divider" /><span>Bibbidi Design System</span></div>
      </section>
    </>
  );
}

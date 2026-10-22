import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { DocPage } from '../types';

type DocumentPaginationProps = { previous?: DocPage; next?: DocPage };

export function DocumentPagination({ previous, next }: DocumentPaginationProps) {
  return (
    <nav className="pagination" aria-label="이전 및 다음 문서">
      {previous ? (
        <a href={`#/${previous.slug}`} className="previous-page">
          <ArrowLeft size={17} /><span><small>이전</small><strong>{previous.title}</strong></span>
        </a>
      ) : <span />}
      {next ? (
        <a href={`#/${next.slug}`} className="next-page">
          <span><small>다음</small><strong>{next.title}</strong></span><ArrowRight size={17} />
        </a>
      ) : <span />}
    </nav>
  );
}

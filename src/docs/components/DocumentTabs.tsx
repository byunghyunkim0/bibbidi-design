import { BookOpen, Braces } from 'lucide-react';
import type { DocTab } from '../types';

type DocumentTabsProps = { tab: DocTab; onChange: (tab: DocTab) => void };

export function DocumentTabs({ tab, onChange }: DocumentTabsProps) {
  return (
    <div className="document-tabs" role="tablist" aria-label="문서 유형">
      {(['overview', 'api'] as const).map((value) => (
        <button
          key={value}
          id={`tab-${value}`}
          role="tab"
          aria-selected={tab === value}
          aria-controls="document-panel"
          tabIndex={tab === value ? 0 : -1}
          className={tab === value ? 'active' : ''}
          onClick={() => onChange(value)}
          onKeyDown={(event) => {
            if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
            event.preventDefault();
            const next = event.key === 'Home' ? 'overview' : event.key === 'End' ? 'api' : tab === 'overview' ? 'api' : 'overview';
            onChange(next);
            document.getElementById(`tab-${next}`)?.focus();
          }}
        >
          {value === 'overview' ? <><BookOpen size={15} />개요</> : <><Braces size={15} />API</>}
        </button>
      ))}
    </div>
  );
}

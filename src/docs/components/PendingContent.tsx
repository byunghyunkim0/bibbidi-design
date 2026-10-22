import { Braces, Code2, Component, FileText, Sparkles } from 'lucide-react';
import type { DocContentProps } from '../types';
import { Preview } from './Preview';

export function PendingPreview({ page }: DocContentProps) {
  const isComponent = page.category === 'components';
  return (
    <Preview title={page.title} caption={isComponent ? '컴포넌트 미리보기' : '가이드 미리보기'} status="준비 중">
      <div className="preview-empty" aria-hidden="true">
        <div className="component-illustration" aria-hidden="true">
          <div className="illustration-back" />
          <div className="illustration-front"><Component size={29} strokeWidth={1.5} /><span /><span /></div>
          <Sparkles className="illustration-spark" size={20} strokeWidth={1.4} />
        </div>
      </div>
    </Preview>
  );
}

export function PendingUsage() {
  return (
    <div className="usage-placeholder" aria-hidden="true">
      <span className="placeholder-icon"><Code2 size={20} strokeWidth={1.5} /></span>
      <span className="placeholder-lines"><i /><i /><i /></span>
    </div>
  );
}

export function PendingGuidelines() {
  return (
    <div className="guide-placeholder" aria-hidden="true">
      <FileText size={17} />
    </div>
  );
}

export function PendingApi() {
  return (
    <div className="api-placeholder" aria-hidden="true">
      <Braces size={30} strokeWidth={1.4} />
    </div>
  );
}

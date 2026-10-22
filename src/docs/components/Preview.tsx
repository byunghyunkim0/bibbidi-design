import type { ReactNode } from 'react';
import { Component } from 'lucide-react';

type PreviewProps = {
  title: string;
  children: ReactNode;
  caption?: string;
  status?: string;
};

/** Documentation-only preview frame. Render real library components as children. */
export function Preview({ title, children, caption = '컴포넌트 미리보기', status }: PreviewProps) {
  return (
    <div className="preview-card">
      <div className="preview-toolbar">
        <div className="traffic-dots"><i /><i /><i /></div>
        <span>{title}</span><span className="preview-label"><span />Preview</span>
      </div>
      <div className="preview-canvas">{children}</div>
      <div className="preview-bottom"><span><Component size={13} />{caption}</span><span>{status}</span></div>
    </div>
  );
}

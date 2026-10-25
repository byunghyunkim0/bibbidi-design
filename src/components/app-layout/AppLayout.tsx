import type { ComponentPropsWithRef } from 'react';
import './AppLayout.css';

export type AppLayoutProps = ComponentPropsWithRef<'div'>;

/** The full-width product surface, outside page width and spacing constraints. */
export function AppLayout({ className, ...props }: AppLayoutProps) {
  return <div {...props} className={['bibbidi-app-layout', className].filter(Boolean).join(' ')} />;
}

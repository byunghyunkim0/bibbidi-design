import { useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import { getWorkspaceLayout } from './layout';
import type { WorkspaceLayoutMetrics, WorkspaceLayoutState } from './layout';
import './WorkspaceLayout.css';

export type WorkspaceLayoutProps = Omit<ComponentPropsWithRef<'div'>, 'children'> & {
  children: ReactNode;
  navigation?: ReactNode;
  asideOpen?: boolean;
  aside?: (layout: WorkspaceLayoutState) => ReactNode;
};

const metricTokens: Record<keyof WorkspaceLayoutMetrics, string> = {
  md: '--layout-breakpoint-md', lg: '--layout-breakpoint-lg', xl: '--layout-breakpoint-xl',
  category: '--layout-width-category', detail: '--layout-width-detail',
  mainMin: '--layout-width-main-min', gutter: '--layout-gutter-desktop',
};

export function WorkspaceLayout({ children, navigation, asideOpen = false, aside, className, ref, ...props }: WorkspaceLayoutProps) {
  const root = useRef<HTMLDivElement>(null);
  const hasNavigation = navigation !== undefined && navigation !== null && navigation !== false;
  const hasAside = asideOpen && !!aside;
  const [layout, setLayout] = useState<WorkspaceLayoutState>({
    navigationPlacement: 'top', asidePlacement: 'overlay', isMobile: true,
  });
  useImperativeHandle(ref, () => root.current!, []);

  useLayoutEffect(() => {
    const element = root.current!;
    const view = element.ownerDocument.defaultView!;
    function update() {
      const styles = view.getComputedStyle(element);
      const metrics = Object.fromEntries(Object.entries(metricTokens).map(([key, token]) =>
        [key, Number.parseFloat(styles.getPropertyValue(token))],
      )) as WorkspaceLayoutMetrics;
      const width = element.getBoundingClientRect().width
        - Number.parseFloat(styles.paddingLeft) - Number.parseFloat(styles.paddingRight)
        - Number.parseFloat(styles.borderLeftWidth) - Number.parseFloat(styles.borderRightWidth);
      const next = getWorkspaceLayout(view.innerWidth, width, hasNavigation, hasAside, metrics);
      setLayout((previous) => previous.navigationPlacement === next.navigationPlacement
        && previous.asidePlacement === next.asidePlacement && previous.isMobile === next.isMobile ? previous : next);
    }
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    view.addEventListener('resize', update);
    return () => { observer.disconnect(); view.removeEventListener('resize', update); };
  }, [hasNavigation, hasAside]);

  return <div {...props} ref={root} className={['bibbidi-workspace-layout', className].filter(Boolean).join(' ')}
    data-navigation={hasNavigation ? layout.navigationPlacement : 'none'} data-aside={hasAside ? layout.asidePlacement : 'none'}>
    {hasNavigation && <div className="bibbidi-workspace-navigation">{navigation}</div>}
    <div className="bibbidi-workspace-main">{children}</div>
    {hasAside && <div className="bibbidi-workspace-aside">{aside!(layout)}</div>}
  </div>;
}

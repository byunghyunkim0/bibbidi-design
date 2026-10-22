export type MenuPlacement = 'top' | 'bottom' | 'left' | 'right'
  | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end'
  | 'left-start' | 'left-end' | 'right-start' | 'right-end';

/** Flip the preferred side when necessary, then keep the panel within the viewport. */
export function getMenuPosition(anchor: DOMRect, panel: DOMRect, placement: MenuPlacement, viewport: { width: number; height: number }) {
  const gutter = 8;
  const edge = 8;
  const [preferred, align] = placement.split('-');
  const space = { top: anchor.top - gutter - edge, bottom: viewport.height - anchor.bottom - gutter - edge,
    left: anchor.left - gutter - edge, right: viewport.width - anchor.right - gutter - edge };
  const opposite = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' } as const;
  let side = preferred as keyof typeof opposite;
  const needed = side === 'top' || side === 'bottom' ? panel.height : panel.width;
  if (space[side] < needed && space[opposite[side]] > space[side]) side = opposite[side];
  const vertical = side === 'top' || side === 'bottom';
  const maxHeight = Math.max(0, vertical ? space[side] : viewport.height - edge * 2);
  const height = Math.min(panel.height, maxHeight);
  let left = vertical ? align === 'start' ? anchor.left : align === 'end' ? anchor.right - panel.width : anchor.left + (anchor.width - panel.width) / 2
    : side === 'right' ? anchor.right + gutter : anchor.left - panel.width - gutter;
  let top = !vertical ? align === 'start' ? anchor.top : align === 'end' ? anchor.bottom - height : anchor.top + (anchor.height - height) / 2
    : side === 'bottom' ? anchor.bottom + gutter : anchor.top - height - gutter;
  left = Math.max(edge, Math.min(left, viewport.width - panel.width - edge));
  top = Math.max(edge, Math.min(top, viewport.height - height - edge));
  return { left, top, maxHeight, placement: `${side}${align ? `-${align}` : ''}` };
}

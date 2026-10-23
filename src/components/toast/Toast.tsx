import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Check, CircleAlert, Info, X } from 'lucide-react';
import './Toast.css';

export type ToastPosition = 'top' | 'bottom';
export type ToastCloseReason = 'timeout' | 'swipe' | 'dismiss';
type CommonProps = {
  open: boolean;
  text: string;
  onClose: (reason: ToastCloseReason) => void;
  leftAddon?: ReactNode;
  /** Milliseconds; 0 keeps the toast open until dismissed. */
  duration?: number;
  bottomOffset?: number;
  topOffset?: number;
  dismissible?: boolean;
  'aria-live'?: 'polite' | 'assertive';
  onExited?: () => void;
  portalContainer?: HTMLElement | null;
  className?: string;
  style?: CSSProperties;
};
export type ToastProps = CommonProps & (
  | { position?: 'bottom'; button?: ReactNode }
  | { position: 'top'; button?: never }
);
export type ToastIconProps = { kind?: 'success' | 'warning' | 'info' };
export type ToastButtonProps = ComponentPropsWithoutRef<'button'>;

function Root({ open, text, onClose, leftAddon, duration, position = 'bottom', button,
  bottomOffset = 20, topOffset = 20, dismissible = false, 'aria-live': priority = 'polite',
  onExited, portalContainer, className, style }: ToastProps) {
  const [present, setPresent] = useState(open);
  const [announcement, setAnnouncement] = useState('');
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(() => typeof document !== 'undefined' && document.hidden);
  const [dragging, setDragging] = useState(false);
  const surface = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const requested = useRef(false);
  const callbacks = useRef({ onClose, onExited });
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const remaining = useRef(0);
  const session = useRef(0);
  const timeout = duration ?? (button ? 5000 : 3000);
  const paused = hovered || focused || hidden || dragging;

  useLayoutEffect(() => { callbacks.current = { onClose, onExited }; });
  const requestClose = useCallback((reason: ToastCloseReason) => {
    if (requested.current) return;
    requested.current = true;
    callbacks.current.onClose(reason);
  }, []);

  useEffect(() => {
    const update = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);
  useLayoutEffect(() => {
    if (!open) return;
    requested.current = false;
    session.current += 1;
    remaining.current = Math.max(0, timeout);
    setPresent(true);
  }, [open, text, timeout]);

  useEffect(() => {
    setAnnouncement('');
    if (!open) return;
    const timer = window.setTimeout(() => setAnnouncement(text), 0);
    return () => window.clearTimeout(timer);
  }, [open, text]);

  useEffect(() => {
    if (!open || timeout <= 0 || paused) return;
    const timerSession = session.current;
    const started = performance.now();
    const timer = window.setTimeout(() => requestClose('timeout'), remaining.current);
    return () => {
      window.clearTimeout(timer);
      if (session.current === timerSession) remaining.current = Math.max(0, remaining.current - (performance.now() - started));
    };
  }, [open, text, timeout, paused, requestClose]);

  useLayoutEffect(() => {
    if (open || !present) return;
    let cancelled = false;
    const element = surface.current;
    const animations = element?.getAnimations() ?? [];
    Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
      if (cancelled) return;
      if (element?.contains(document.activeElement) && previousFocus.current?.isConnected) previousFocus.current.focus({ preventScroll: true });
      setPresent(false);
      setFocused(false);
      setHovered(false);
      setDragging(false);
      callbacks.current.onExited?.();
    });
    return () => { cancelled = true; };
  }, [open, present]);

  if (typeof document === 'undefined') return null;
  return createPortal(<>
    <div className="bibbidi-toast-announcer" role={priority === 'assertive' ? 'alert' : 'status'} aria-live={priority} aria-atomic="true">{announcement}</div>
    {present && <div className="bibbidi-toast-positioner" data-position={position}
      style={{ '--toast-top-offset': `${Math.max(0, topOffset)}px`, '--toast-bottom-offset': `${Math.max(0, bottomOffset)}px` } as CSSProperties}>
      <div ref={surface} className={['bibbidi-toast', className].filter(Boolean).join(' ')} style={style} data-state={open ? 'open' : 'closing'}
        onPointerEnter={(event) => { if (event.pointerType !== 'touch') setHovered(true); }} onPointerLeave={() => setHovered(false)}
        onFocusCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node)) {
            previousFocus.current = event.relatedTarget instanceof HTMLElement ? event.relatedTarget : null;
          }
          setFocused(true);
        }}
        onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setFocused(false); }}
        onKeyDown={(event) => { if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); requestClose('dismiss'); } }}
        onPointerDown={(event) => {
          if (event.button !== 0 || (event.target as Element).closest('button, a, input, select, textarea, [role="button"]')) return;
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
          setDragging(true);
        }}
        onPointerUp={(event) => {
          const start = drag.current;
          drag.current = null;
          setDragging(false);
          if (!start || start.id !== event.pointerId) return;
          if (Math.max(Math.abs(event.clientX - start.x), Math.abs(event.clientY - start.y)) >= 48) requestClose('swipe');
        }}
        onPointerCancel={() => { drag.current = null; setDragging(false); }}>
        {leftAddon && <span className="bibbidi-toast-addon" aria-hidden="true">{leftAddon}</span>}
        <p className="bibbidi-toast-text">{text}</p>
        {position === 'bottom' && button && <div className="bibbidi-toast-button-slot">{button}</div>}
        {dismissible && <button type="button" className="bibbidi-toast-dismiss" aria-label="알림 닫기" onClick={() => requestClose('dismiss')}><X size={18} aria-hidden="true" /></button>}
      </div>
    </div>}
  </>, portalContainer ?? document.body);
}
function ToastButton({ className, type = 'button', ...props }: ToastButtonProps) {
  return <button {...props} type={type} className={['bibbidi-toast-button', className].filter(Boolean).join(' ')} />;
}
function Icon({ kind = 'success' }: ToastIconProps) {
  const Symbol = kind === 'warning' ? CircleAlert : kind === 'info' ? Info : Check;
  return <span className="bibbidi-toast-icon" data-kind={kind}><Symbol size={18} aria-hidden="true" /></span>;
}
export const Toast = Object.assign(Root, { Button: ToastButton, Icon });

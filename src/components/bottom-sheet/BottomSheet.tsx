import { useId, useLayoutEffect, useRef } from 'react';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { X } from 'lucide-react';
import { Button } from '../button';
import type { ButtonProps } from '../button';
import './BottomSheet.css';

export type BottomSheetProps = Omit<ComponentPropsWithoutRef<'dialog'>, 'open' | 'onClose' | 'onCancel' | 'children'> & {
  open: boolean;
  onClose: () => void;
  header?: ReactNode;
  headerDescription?: ReactNode;
  cta?: ReactNode;
  children?: ReactNode;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
};

let locks = 0;
let previousOverflow = '';
function lockScroll() {
  if (locks++ === 0) {
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }
  return () => { if (--locks === 0) document.body.style.overflow = previousOverflow; };
}

function Root({ open, onClose, header, headerDescription, cta, children,
  closeOnBackdrop = true, closeOnEscape = true, className,
  'aria-label': ariaLabel, 'aria-labelledby': labelledBy, 'aria-describedby': describedBy,
  onPointerDown, onPointerUp, ...props }: BottomSheetProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const backdropPress = useRef(false);
  const release = useRef<(() => void) | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  // Keep the modal and its focus/scroll lock alive until the exit finishes.
  useLayoutEffect(() => () => {
    release.current?.();
    release.current = null;
  }, []);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    let cancelled = false;
    if (open) {
      if (!dialog.open) {
        const previous = document.activeElement;
        // Focus the dialog's controls at their resting position before animating.
        delete dialog.dataset.state;
        dialog.showModal();
        const unlock = lockScroll();
        release.current = () => {
          dialog.close();
          unlock();
          if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true });
        };
      }
      dialog.dataset.state = 'open';
    } else if (dialog.open) {
      dialog.dataset.state = 'closing';
      const animations = panelRef.current!.getAnimations();
      Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
        if (cancelled) return;
        release.current?.();
        release.current = null;
      });
    }
    return () => { cancelled = true; };
  }, [open]);

  return (
    <dialog {...props} ref={ref} className={['bibbidi-bottom-sheet', className].filter(Boolean).join(' ')}
      aria-modal="true" aria-label={ariaLabel ?? (!header && !labelledBy ? '상세 내용' : undefined)}
      aria-labelledby={labelledBy ?? (header ? titleId : undefined)}
      aria-describedby={describedBy ?? (headerDescription ? descriptionId : undefined)}
      onCancel={(event) => { event.preventDefault(); if (closeOnEscape) onClose(); }}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        backdropPress.current = !event.defaultPrevented && event.target === event.currentTarget;
      }}
      onPointerUp={(event) => {
        onPointerUp?.(event);
        if (!event.defaultPrevented && backdropPress.current && event.target === event.currentTarget && closeOnBackdrop) onClose();
        backdropPress.current = false;
      }}>
      <div ref={panelRef} className="bibbidi-bottom-sheet-panel">
        <div className="bibbidi-bottom-sheet-top">
          <div className="bibbidi-bottom-sheet-heading">
            {header && <div id={titleId}>{header}</div>}
            {headerDescription && <div id={descriptionId}>{headerDescription}</div>}
          </div>
          <button type="button" className="bibbidi-bottom-sheet-close" aria-label="닫기" onClick={onClose}><X size={22} aria-hidden="true" /></button>
        </div>
        <div className="bibbidi-bottom-sheet-body">{children}</div>
        {cta && <div className="bibbidi-bottom-sheet-footer">{cta}</div>}
      </div>
    </dialog>
  );
}
function Header({ className, ...props }: ComponentPropsWithoutRef<'h2'>) {
  return <h2 {...props} className={['bibbidi-bottom-sheet-title', className].filter(Boolean).join(' ')} />;
}
function HeaderDescription({ className, ...props }: ComponentPropsWithoutRef<'p'>) {
  return <p {...props} className={['bibbidi-bottom-sheet-description', className].filter(Boolean).join(' ')} />;
}
function CTA(props: ButtonProps) { return <Button {...props} display="block" />; }
export type BottomSheetDoubleCTAProps = { leftButton: ReactNode; rightButton: ReactNode };
function DoubleCTA({ leftButton, rightButton }: BottomSheetDoubleCTAProps) {
  return <div className="bibbidi-bottom-sheet-double-cta"><div>{leftButton}</div><div>{rightButton}</div></div>;
}
export type BottomSheetSelectProps = {
  value?: string;
  onChange: (value: string) => void;
  options: { name: string; value: string; disabled?: boolean }[];
  'aria-label': string;
};
function Select({ value, onChange, options, 'aria-label': label }: BottomSheetSelectProps) {
  const name = useId();
  return <div className="bibbidi-bottom-sheet-select" role="group" aria-label={label}>
    {options.map((option) => <label key={option.value} className="bibbidi-bottom-sheet-option" data-disabled={option.disabled || undefined}>
      <span>{option.name}</span><input type="radio" name={name} value={option.value} checked={value === option.value}
        disabled={option.disabled} onChange={() => onChange(option.value)} />
    </label>)}
  </div>;
}
export const BottomSheet = Object.assign(Root, { Header, HeaderDescription, CTA, DoubleCTA, Select });

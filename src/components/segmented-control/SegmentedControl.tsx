import {
  Children, cloneElement, createContext, isValidElement, useContext,
  useImperativeHandle, useLayoutEffect, useRef, useState,
} from 'react';
import type { ComponentPropsWithRef, KeyboardEvent, ReactElement } from 'react';
import './SegmentedControl.css';

export type SegmentedControlSize = 'small' | 'large';
export type SegmentedControlAlignment = 'fixed' | 'fluid';

export type SegmentedControlProps = Omit<ComponentPropsWithRef<'div'>, 'onChange' | 'defaultValue'> & {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  size?: SegmentedControlSize;
  alignment?: SegmentedControlAlignment;
  disabled?: boolean;
};

export type SegmentedControlItemProps = Omit<ComponentPropsWithRef<'button'>, 'value' | 'role' | 'aria-checked' | 'type'> & {
  value: string;
  size?: SegmentedControlSize;
};

const SelectionContext = createContext<{
  value?: string;
  size: SegmentedControlSize;
  disabled: boolean;
  select: (value: string) => void;
} | null>(null);

function isUnavailable(props: Pick<SegmentedControlItemProps, 'disabled' | 'aria-disabled'>) {
  return props.disabled || props['aria-disabled'] === true || props['aria-disabled'] === 'true';
}

function SegmentedControlItem({ value, size, disabled, className, onClick, children, ...props }: SegmentedControlItemProps) {
  const group = useContext(SelectionContext);
  const unavailable = group?.disabled || isUnavailable({ ...props, disabled });

  return (
    <button
      {...props}
      type="button"
      role="radio"
      value={value}
      disabled={disabled || group?.disabled}
      aria-checked={group?.value === value}
      data-size={size ?? group?.size ?? 'small'}
      className={['bibbidi-segmented-item', className].filter(Boolean).join(' ')}
      onClick={(event) => {
        if (unavailable) { event.preventDefault(); return; }
        onClick?.(event);
        if (!event.defaultPrevented) group?.select(value);
      }}
    >{children}</button>
  );
}

function SegmentedControlRoot({
  value, defaultValue, onChange, size = 'small', alignment = 'fixed', disabled = false,
  children, className, ref, onKeyDown, 'aria-disabled': ariaDisabled, ...props
}: SegmentedControlProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [scrolledFromStart, setScrolledFromStart] = useState(false);
  const selectedValue = value !== undefined ? value : internalValue;
  const groupDisabled = disabled || ariaDisabled === true || ariaDisabled === 'true';
  const rootRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => rootRef.current!, []);

  const items: ReactElement<SegmentedControlItemProps>[] = [];
  Children.forEach(children, (child) => {
    if (isValidElement<SegmentedControlItemProps>(child) && child.type === SegmentedControlItem) items.push(child);
  });
  const selectedIndex = items.findIndex((item) => item.props.value === selectedValue);
  const focusIndex = selectedIndex >= 0 && !isUnavailable(items[selectedIndex].props)
    ? selectedIndex : items.findIndex((item) => !isUnavailable(item.props));

  function select(next: string) {
    if (groupDisabled || next === selectedValue) return;
    if (value === undefined) setInternalValue(next);
    onChange?.(next);
  }

  function updateScrollState() {
    const viewport = viewportRef.current;
    setScrolledFromStart(alignment === 'fluid' && !!viewport && Math.abs(viewport.scrollLeft) > 2);
  }

  // Measure actual buttons, including changes to fonts, labels and container width.
  useLayoutEffect(() => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;
    const selected = track.children[selectedIndex] as HTMLButtonElement | undefined;
    function measure() {
      track!.style.setProperty('--segmented-indicator-left', `${selected?.offsetLeft ?? 0}px`);
      track!.style.setProperty('--segmented-indicator-width', `${selected?.offsetWidth ?? 0}px`);
      track!.style.setProperty('--segmented-indicator-top', `${selected?.offsetTop ?? 0}px`);
      track!.style.setProperty('--segmented-indicator-height', `${selected?.offsetHeight ?? 0}px`);
      updateScrollState();
    }
    measure();
    const frame = requestAnimationFrame(() => { track.dataset.ready = 'true'; });
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    observer?.observe(viewport);
    observer?.observe(track);
    for (const item of track.children) observer?.observe(item);
    if (!observer) window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      if (!observer) window.removeEventListener('resize', measure);
    };
  });

  // Keep scrolling local so changing the selection never scrolls the document.
  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const selected = trackRef.current?.children[selectedIndex];
    if (!viewport || !selected || alignment !== 'fluid') return;
    const view = viewport.getBoundingClientRect();
    const item = selected.getBoundingClientRect();
    const rtl = getComputedStyle(viewport).direction === 'rtl';
    const hasStartButton = !groupDisabled && Math.abs(viewport.scrollLeft) > 2;
    const leftInset = hasStartButton && !rtl ? 40 : 4;
    const rightInset = hasStartButton && rtl ? 40 : 4;
    if (item.left < view.left + leftInset) viewport.scrollLeft += item.left - view.left - leftInset;
    else if (item.right > view.right - rightInset) viewport.scrollLeft += item.right - view.right + rightInset;
  }, [selectedValue, selectedIndex, alignment, groupDisabled]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented || groupDisabled || event.altKey || event.ctrlKey || event.metaKey) return;
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
    const buttons = Array.from(trackRef.current?.children ?? []) as HTMLButtonElement[];
    const available = buttons.filter((button) => !button.disabled && button.getAttribute('aria-disabled') !== 'true');
    const current = available.indexOf(event.target as HTMLButtonElement);
    if (current < 0) return;
    event.preventDefault();
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
    let step = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1;
    if (rtl && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) step *= -1;
    const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? available.length - 1
      : (current + step + available.length) % available.length;
    available[nextIndex].focus({ preventScroll: true });
    available[nextIndex].click();
  }

  return (
    <SelectionContext.Provider value={{ value: selectedValue, size, disabled: groupDisabled, select }}>
      <div
        {...props}
        ref={rootRef}
        role="radiogroup"
        aria-orientation="horizontal"
        aria-disabled={groupDisabled || undefined}
        className={['bibbidi-segmented-control', className].filter(Boolean).join(' ')}
        data-alignment={alignment}
        data-disabled={groupDisabled || undefined}
        onKeyDown={handleKeyDown}
      >
        <div className="bibbidi-segmented-viewport" ref={viewportRef} onScroll={updateScrollState}>
          <div className="bibbidi-segmented-track" ref={trackRef} role="presentation">
            {items.map((item, index) => cloneElement(item, {
              key: item.key ?? item.props.value,
              tabIndex: !groupDisabled && index === focusIndex ? 0 : -1,
            }))}
          </div>
        </div>
        {scrolledFromStart && !groupDisabled && (
          <button
            type="button"
            className="bibbidi-segmented-start"
            aria-label="첫 번째 항목으로 스크롤"
            onClick={() => {
              // Return focus to a persistent element before the scroll button disappears.
              const buttons = Array.from(trackRef.current?.children ?? []) as HTMLButtonElement[];
              const first = buttons.find((button) => !button.disabled && button.getAttribute('aria-disabled') !== 'true');
              first?.focus({ preventScroll: true });
              viewportRef.current?.scrollTo({ left: 0, behavior: 'instant' });
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m10 4-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        )}
      </div>
    </SelectionContext.Provider>
  );
}

export const SegmentedControl = Object.assign(SegmentedControlRoot, { Item: SegmentedControlItem });

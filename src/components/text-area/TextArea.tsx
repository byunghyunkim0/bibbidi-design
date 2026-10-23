import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { ComponentPropsWithRef, CSSProperties, ReactNode } from 'react';
import type { TextFieldLabelOption, TextFieldVariant } from '../text-field';
import './TextArea.css';

export type TextAreaVariant = TextFieldVariant;
export type TextAreaLabelOption = TextFieldLabelOption;
export type TextAreaProps = Omit<ComponentPropsWithRef<'textarea'>, 'value' | 'defaultValue' | 'children'> & {
  label: string;
  variant?: TextAreaVariant;
  labelOption?: TextAreaLabelOption;
  help?: ReactNode;
  hasError?: boolean;
  value?: string;
  defaultValue?: string;
  /** A fixed border-box height. Omit to grow and shrink with the content. */
  height?: string | number;
  minHeight?: string | number;
};

export function TextArea({ label, variant = 'box', labelOption = 'appear', help, hasError = false,
  value, defaultValue = '', height, minHeight, rows = 3, id: providedId, className, style, ref,
  disabled, readOnly, onChange, 'aria-describedby': describedBy, 'aria-invalid': invalid, ...props }: TextAreaProps) {
  const generatedId = useId();
  const id = providedId ?? generatedId;
  const textarea = useRef<HTMLTextAreaElement>(null);
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  const fixed = height !== undefined && height !== 'auto';
  const hasHelp = help !== undefined && help !== null && help !== false && help !== '';

  const resize = useCallback(() => {
    const element = textarea.current;
    if (!element || element.clientWidth === 0 || fixed) return;
    // Collapse before measuring so deleting text can shrink the field too.
    const previousScrollTop = element.scrollTop;
    element.style.height = '0px';
    const computed = getComputedStyle(element);
    const borders = parseFloat(computed.borderTopWidth) + parseFloat(computed.borderBottomWidth);
    element.style.height = `${Math.ceil(element.scrollHeight + borders)}px`;
    element.scrollTop = previousScrollTop;
  }, [fixed]);

  useLayoutEffect(() => { resize(); }, [resize, current, minHeight, rows, variant]);
  useLayoutEffect(() => {
    const element = textarea.current;
    if (!element || fixed) return;
    let width = element.getBoundingClientRect().width;
    const observer = new ResizeObserver(() => {
      const nextWidth = element.getBoundingClientRect().width;
      if (nextWidth !== width) { width = nextWidth; resize(); }
    });
    observer.observe(element);
    let active = true;
    const onFonts = () => { if (active) resize(); };
    document.fonts.ready.then(onFonts);
    document.fonts.addEventListener('loadingdone', onFonts);
    return () => { active = false; observer.disconnect(); document.fonts.removeEventListener('loadingdone', onFonts); };
  }, [fixed, resize]);
  useEffect(() => {
    const form = textarea.current?.form;
    if (!form) return;
    const reset = (event: Event) => queueMicrotask(() => {
      if (!event.defaultPrevented && value === undefined) setInternal(defaultValue);
    });
    form.addEventListener('reset', reset);
    return () => form.removeEventListener('reset', reset);
  }, [value, defaultValue, props.form]);

  return <div className={['bibbidi-text-area', className].filter(Boolean).join(' ')} style={style}
    data-variant={variant} data-error={hasError || undefined} data-disabled={disabled || undefined} data-readonly={readOnly || undefined}>
    <label className="bibbidi-text-area-label" data-hidden={labelOption === 'appear' && !current || undefined} htmlFor={id}>
      {label}{props.required && <span aria-hidden="true"> *</span>}
    </label>
    <textarea {...props} ref={(element) => { textarea.current = element; if (typeof ref === 'function') return ref(element); if (ref) ref.current = element; }}
      id={id} className="bibbidi-text-area-input" value={current} rows={rows} disabled={disabled} readOnly={readOnly}
      style={{ '--text-area-rows': rows, height: fixed ? height : undefined, minHeight, overflowY: fixed ? 'auto' : 'hidden' } as CSSProperties}
      aria-invalid={hasError || invalid || undefined}
      aria-describedby={[describedBy, hasHelp ? `${id}-help` : undefined].filter(Boolean).join(' ') || undefined}
      onChange={(event) => { if (value === undefined) setInternal(event.target.value); onChange?.(event); }} />
    {hasHelp && <div className="bibbidi-text-area-help" id={`${id}-help`} aria-live="polite">{help}</div>}
  </div>;
}

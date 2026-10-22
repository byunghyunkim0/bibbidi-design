import { createContext, useContext, useEffect, useId, useImperativeHandle, useRef, useState } from 'react';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import './SelectBox.css';

export type SelectBoxColumns = 1 | 2 | 3;
export type SelectBoxLayout = 'horizontal' | 'vertical';
export type SelectBoxFooterVisibility = 'when-selected' | 'when-not-selected' | 'always';

type GroupBase = Omit<ComponentPropsWithRef<'div'>, 'onChange' | 'defaultValue' | 'role'> & {
  columns?: SelectBoxColumns;
  disabled?: boolean;
  name?: string;
  form?: string;
  hideControl?: boolean;
};
export type SelectBoxProps = GroupBase & (
  | { type?: 'single'; value?: string; defaultValue?: string; onChange?: (value: string) => void }
  | { type: 'multiple'; value?: string[]; defaultValue?: string[]; onChange?: (value: string[]) => void;
      maxSelected?: number; onLimitReached?: (max: number) => void }
);
export type SelectBoxItemProps = Omit<ComponentPropsWithRef<'input'>,
  'type' | 'size' | 'children' | 'value' | 'checked' | 'defaultChecked' | 'name' | 'form' | 'role' | 'aria-checked' | 'prefix' | 'readOnly'
> & {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  prefix?: ReactNode;
  layout?: SelectBoxLayout;
  hideControl?: boolean;
  footer?: ReactNode;
  footerVisibility?: SelectBoxFooterVisibility;
};

type SelectionContext = {
  type: 'single' | 'multiple';
  values: string[];
  name: string;
  form?: string;
  disabled: boolean;
  columns: SelectBoxColumns;
  hideControl: boolean;
  select: (value: string, checked: boolean) => void;
};
const Selection = createContext<SelectionContext | null>(null);

function SelectBoxRoot(props: SelectBoxProps) {
  const { type = 'single', columns = 1, disabled = false, name, form, hideControl = false,
    value, defaultValue, onChange: _onChange, children, className, style, ref,
    'aria-disabled': ariaDisabled, ...rest } = props;
  // Selection-only options must never reach the DOM.
  const { maxSelected: _maxSelected, onLimitReached: _onLimitReached, ...divProps } = rest as
    typeof rest & { maxSelected?: number; onLimitReached?: (max: number) => void };
  const generatedName = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => rootRef.current!, []);
  const [internalValue, setInternalValue] = useState<string | string[]>(defaultValue ?? []);
  const selected = value ?? internalValue;
  const values = Array.isArray(selected) ? selected : [selected];
  const unavailable = disabled || ariaDisabled === true || ariaDisabled === 'true';

  // Inputs are controlled internally so reset also updates conditional footer content.
  useEffect(() => {
    const ownerForm = rootRef.current?.querySelector('input')?.form;
    if (!ownerForm || value !== undefined) return;
    const reset = (event: Event) => {
      queueMicrotask(() => {
        if (!event.defaultPrevented) setInternalValue(defaultValue ?? []);
      });
    };
    ownerForm.addEventListener('reset', reset);
    return () => ownerForm.removeEventListener('reset', reset);
  });

  function select(itemValue: string, checked: boolean) {
    if (unavailable) return;
    if (props.type === 'multiple') {
      if (checked && !values.includes(itemValue) && props.maxSelected !== undefined && values.length >= props.maxSelected) {
        props.onLimitReached?.(props.maxSelected);
        return;
      }
      const next = checked ? [...new Set([...values, itemValue])] : values.filter((item) => item !== itemValue);
      if (value === undefined) setInternalValue(next);
      props.onChange?.(next);
    } else if (checked && !values.includes(itemValue)) {
      if (value === undefined) setInternalValue(itemValue);
      props.onChange?.(itemValue);
    }
  }

  return (
    <Selection.Provider value={{ type, columns, values, disabled: unavailable, name: name ?? generatedName, form, hideControl, select }}>
      <div {...divProps} ref={rootRef} role={type === 'single' ? 'radiogroup' : 'group'}
        aria-disabled={unavailable || undefined}
        className={['bibbidi-select-box-group', className].filter(Boolean).join(' ')}
        data-columns={columns} style={style}>
        {children}
      </div>
    </Selection.Provider>
  );
}

function SelectBoxItem({ value, label, description, prefix, layout, hideControl,
  footer, footerVisibility = 'when-selected', disabled = false, className, style,
  onChange, 'aria-disabled': ariaDisabled, 'aria-labelledby': labelledBy, 'aria-describedby': describedBy,
  ...inputProps }: SelectBoxItemProps) {
  const group = useContext(Selection);
  const id = useId();
  if (!group) throw new Error('SelectBox.Item must be used inside SelectBox.');
  const checked = group.values.includes(value);
  const unavailable = group.disabled || disabled || ariaDisabled === true || ariaDisabled === 'true';
  const showFooter = footer != null && (footerVisibility === 'always' || (footerVisibility === 'when-selected' ? checked : !checked));
  const hasDescription = description != null;

  return (
    <label className={['bibbidi-select-box', className].filter(Boolean).join(' ')} style={style}
      data-layout={layout ?? (group.columns === 1 ? 'horizontal' : 'vertical')}
      data-selected={checked || undefined} data-disabled={unavailable || undefined}>
      <input {...inputProps} className="bibbidi-select-box-input"
        type={group.type === 'single' ? 'radio' : 'checkbox'} name={group.name} form={group.form}
        value={value} checked={checked} disabled={unavailable}
        aria-labelledby={labelledBy ?? (inputProps['aria-label'] ? undefined : `${id}-label`)}
        aria-describedby={[hasDescription ? `${id}-description` : '', showFooter ? `${id}-footer` : '', describedBy].filter(Boolean).join(' ') || undefined}
        onChange={(event) => { group.select(value, event.currentTarget.checked); onChange?.(event); }} />
      <span className="bibbidi-select-box-content">
        {prefix != null && <span className="bibbidi-select-box-prefix" aria-hidden="true">{prefix}</span>}
        <span className="bibbidi-select-box-body">
          <span className="bibbidi-select-box-label" id={`${id}-label`}>{label}</span>
          {hasDescription && <span className="bibbidi-select-box-description" id={`${id}-description`}>{description}</span>}
        </span>
        {!(hideControl ?? group.hideControl) && <span className="bibbidi-select-box-control" data-type={group.type} aria-hidden="true">
          {group.type === 'multiple' && <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="m3 8 3.3 3.3L13 4.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
        </span>}
      </span>
      {showFooter && <span className="bibbidi-select-box-footer" id={`${id}-footer`}>{footer}</span>}
    </label>
  );
}

export const SelectBox = Object.assign(SelectBoxRoot, { Item: SelectBoxItem });

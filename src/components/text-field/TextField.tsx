import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import { ChevronDown, Eye, EyeOff, X } from 'lucide-react';
import './TextField.css';

export type TextFieldVariant = 'box' | 'line' | 'big' | 'hero';
export type TextFieldLabelOption = 'appear' | 'sustain';
type FieldProps = {
  label: string;
  variant?: TextFieldVariant;
  labelOption?: TextFieldLabelOption;
  /** Visually hide the label even when a value is present; keep its accessible name. */
  labelHidden?: boolean;
  help?: ReactNode;
  hasError?: boolean;
  prefix?: string;
  suffix?: string;
  right?: ReactNode;
};
export type TextFieldProps = Omit<ComponentPropsWithRef<'input'>, 'size' | 'prefix' | 'children' | 'value' | 'defaultValue' | 'type'> & FieldProps & {
  value?: string;
  defaultValue?: string;
  type?: 'text' | 'email' | 'tel' | 'url' | 'search' | 'number' | 'password';
};
export type TextFieldClearableProps = Omit<TextFieldProps, 'right'> & { onClear?: () => void };
export type TextFieldPasswordProps = Omit<TextFieldProps, 'right' | 'type'> & { onVisibilityChange?: (visible: boolean) => void };
export type TextFieldButtonProps = Omit<ComponentPropsWithRef<'button'>, 'children' | 'value' | 'prefix' | 'type'> & FieldProps & { value?: string; placeholder?: string; required?: boolean };

type InputProps = TextFieldProps & {
  clearable?: boolean;
  onClear?: () => void;
  password?: boolean;
  onVisibilityChange?: (visible: boolean) => void;
};
function Input({ label, variant = 'box', labelOption = 'appear', labelHidden = false, help, hasError = false, prefix, suffix, right,
  id: providedId, className, style, ref, value, defaultValue = '', onChange, disabled, readOnly,
  clearable, onClear, password, onVisibilityChange, type = 'text',
  'aria-describedby': describedBy, 'aria-invalid': invalid, ...props }: InputProps) {
  const generatedId = useId();
  const id = providedId ?? generatedId;
  const input = useRef<HTMLInputElement>(null);
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  const [visible, setVisible] = useState(false);
  const hasHelp = help !== undefined && help !== null && help !== false && help !== '';
  const description = [describedBy, hasHelp ? `${id}-help` : undefined].filter(Boolean).join(' ') || undefined;
  useEffect(() => {
    const form = input.current?.form;
    if (!form) return;
    const reset = (event: Event) => queueMicrotask(() => {
      if (event.defaultPrevented) return;
      if (value === undefined) setInternal(defaultValue);
      setVisible(false);
    });
    form.addEventListener('reset', reset);
    return () => form.removeEventListener('reset', reset);
  }, [value, defaultValue, props.form]);
  return <div className={['bibbidi-text-field', className].filter(Boolean).join(' ')} style={style}
    data-variant={variant} data-error={hasError || undefined} data-disabled={disabled || undefined} data-readonly={readOnly || undefined}>
    <label className="bibbidi-text-field-label" data-hidden={labelHidden || (labelOption === 'appear' && !current) || undefined} htmlFor={id}>
      {label}{props.required && <span aria-hidden="true"> *</span>}
    </label>
    <div className="bibbidi-text-field-control">
      {prefix && <span className="bibbidi-text-field-affix" aria-hidden="true">{prefix}</span>}
      <input {...props} ref={(element) => { input.current = element; if (typeof ref === 'function') return ref(element); if (ref) ref.current = element; }}
        id={id} className="bibbidi-text-field-input" type={password ? visible ? 'text' : 'password' : type}
        value={current} disabled={disabled} readOnly={readOnly}
        aria-invalid={hasError || invalid || undefined} aria-describedby={description}
        onChange={(event) => { if (value === undefined) setInternal(event.target.value); onChange?.(event); }} />
      {suffix && <span className="bibbidi-text-field-affix" aria-hidden="true">{suffix}</span>}
      {clearable && current && !disabled && !readOnly && <button type="button" className="bibbidi-text-field-action" aria-label={`${label} 지우기`}
        onClick={() => { if (value === undefined) setInternal(''); onClear?.(); input.current?.focus(); }}><X size={18} aria-hidden="true" /></button>}
      {password && <button type="button" className="bibbidi-text-field-action" disabled={disabled} aria-label="비밀번호 표시" aria-pressed={visible}
        onClick={() => { setVisible(!visible); onVisibilityChange?.(!visible); }}>{visible ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={20} aria-hidden="true" />}</button>}
      {right && <span className="bibbidi-text-field-right">{right}</span>}
    </div>
    {hasHelp && <div className="bibbidi-text-field-help" id={`${id}-help`} aria-live="polite">{help}</div>}
  </div>;
}
function TextFieldBase(props: TextFieldProps) { return <Input {...props} />; }
function Clearable(props: TextFieldClearableProps) { return <Input {...props} clearable />; }
function Password(props: TextFieldPasswordProps) { return <Input {...props} password />; }
function FieldButton({ label, variant = 'box', labelOption = 'appear', labelHidden = false, help, hasError = false, prefix, suffix, required,
  right = <ChevronDown size={20} aria-hidden="true" />, value, placeholder, id: providedId, className, style,
  'aria-describedby': describedBy, 'aria-labelledby': labelledBy, 'aria-invalid': invalid, disabled, ...props }: TextFieldButtonProps) {
  const generatedId = useId();
  const id = providedId ?? generatedId;
  const hasHelp = help !== undefined && help !== null && help !== false && help !== '';
  return <div className={['bibbidi-text-field', className].filter(Boolean).join(' ')} style={style} data-variant={variant} data-error={hasError || undefined} data-disabled={disabled || undefined}>
    <label id={`${id}-label`} htmlFor={id} className="bibbidi-text-field-label" data-hidden={labelHidden || (labelOption === 'appear' && !value) || undefined}>{label}{required && <span aria-hidden="true"> *</span>}</label>
    {required && <span id={`${id}-required`} className="bibbidi-text-field-sr-only">필수 항목입니다.</span>}
    <button {...props} id={id} type="button" disabled={disabled} className="bibbidi-text-field-control bibbidi-text-field-button"
      aria-labelledby={labelledBy ?? `${id}-label ${id}-value`} aria-invalid={invalid}
      aria-describedby={[required ? `${id}-required` : undefined, describedBy, hasHelp ? `${id}-help` : undefined].filter(Boolean).join(' ') || undefined}>
      {prefix && <span className="bibbidi-text-field-affix" aria-hidden="true">{prefix}</span>}
      <span id={`${id}-value`} className="bibbidi-text-field-value" data-placeholder={!value || undefined}>{value || placeholder || '선택해주세요'}</span>
      {suffix && <span className="bibbidi-text-field-affix" aria-hidden="true">{suffix}</span>}
      {right && <span className="bibbidi-text-field-right" aria-hidden="true">{right}</span>}
    </button>
    {hasHelp && <div className="bibbidi-text-field-help" id={`${id}-help`} aria-live="polite">{help}</div>}
  </div>;
}
export const TextField = Object.assign(TextFieldBase, { Clearable, Password, Button: FieldButton });

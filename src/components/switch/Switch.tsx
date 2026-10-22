import type { ChangeEvent, ComponentPropsWithRef } from 'react';
import './Switch.css';

export type SwitchProps = Omit<
  ComponentPropsWithRef<'input'>,
  'type' | 'role' | 'size' | 'children' | 'aria-checked' | 'onChange' | 'readOnly'
> & {
  hasTouchEffect?: boolean;
  onChange?: (event: ChangeEvent<HTMLInputElement>, checked: boolean) => void;
};

/** A native checkbox with switch semantics. className and style target the outer touch area. */
export function Switch({
  hasTouchEffect = true, disabled = false, className, style, onChange,
  'aria-disabled': ariaDisabled, ...props
}: SwitchProps) {
  const unavailable = disabled || ariaDisabled === true || ariaDisabled === 'true';

  return (
    <span
      className={['bibbidi-switch', className].filter(Boolean).join(' ')}
      style={style}
      data-touch-effect={hasTouchEffect || undefined}
    >
      <input
        {...props}
        className="bibbidi-switch-input"
        type="checkbox"
        role="switch"
        disabled={unavailable}
        aria-disabled={unavailable || undefined}
        onChange={(event) => onChange?.(event, event.currentTarget.checked)}
      />
      <span className="bibbidi-switch-track" aria-hidden="true" />
    </span>
  );
}

import type { ComponentPropsWithRef, MouseEvent, ReactNode } from 'react';
import './GridList.css';

export type GridListColumn = 1 | 2 | 3;

export type GridListProps = ComponentPropsWithRef<'ul'> & {
  column?: GridListColumn;
};

export type GridListItemProps = Omit<ComponentPropsWithRef<'button'>, 'type'> & {
  image: ReactNode;
};

function GridListRoot({ column = 3, className, role = 'list', ...props }: GridListProps) {
  return (
    <ul
      {...props}
      role={role}
      className={['bibbidi-grid-list', className].filter(Boolean).join(' ')}
      data-column={column}
    />
  );
}

function GridListItem({ image, children, className, disabled, onClick, 'aria-disabled': ariaDisabled, ...props }: GridListItemProps) {
  const unavailable = disabled || ariaDisabled === true || ariaDisabled === 'true';

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (unavailable) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onClick?.(event);
  }

  return (
    <li className="bibbidi-grid-list-cell">
      <button
        {...props}
        type="button"
        className={['bibbidi-grid-list-item', className].filter(Boolean).join(' ')}
        disabled={disabled}
        aria-disabled={ariaDisabled}
        onClick={handleClick}
      >
        <span className="bibbidi-grid-list-image" aria-hidden="true">{image}</span>
        <span className="bibbidi-grid-list-label">{children}</span>
      </button>
    </li>
  );
}

export const GridList = Object.assign(GridListRoot, { Item: GridListItem });

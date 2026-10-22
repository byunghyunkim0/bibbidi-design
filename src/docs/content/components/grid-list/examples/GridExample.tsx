import { Camera, CalendarDays, Flower2, Gem, MapPin, Plane } from 'lucide-react';
import { GridList } from '../../../../../components/grid-list';
import type { GridListColumn } from '../../../../../components/grid-list';

const items = [
  { label: '준비 일정', Icon: CalendarDays },
  { label: '웨딩홀', Icon: MapPin },
  { label: '스튜디오', Icon: Camera },
  { label: '예물', Icon: Gem },
  { label: '부케', Icon: Flower2 },
  { label: '신혼여행', Icon: Plane },
];

type GridExampleProps = {
  column?: GridListColumn;
  count?: number;
  disabled?: boolean;
  label: string;
  onActivate: (label: string) => void;
};

export function GridExample({ column = 3, count = 6, disabled = false, label, onActivate }: GridExampleProps) {
  return (
    <GridList column={column} aria-label={label}>
      {items.slice(0, count).map(({ label: itemLabel, Icon }, index) => (
        <GridList.Item
          key={itemLabel}
          image={<span className="grid-list-doc-icon"><Icon size={24} strokeWidth={1.7} /></span>}
          disabled={disabled && index === 1}
          onClick={() => onActivate(itemLabel)}
        >{itemLabel}</GridList.Item>
      ))}
    </GridList>
  );
}

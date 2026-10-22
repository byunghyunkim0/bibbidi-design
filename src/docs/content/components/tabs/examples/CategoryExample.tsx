import { useId, useState } from 'react';
import { Tab } from '../../../../../components/tab';
import type { TabSize } from '../../../../../components/tab';

export type Category = { label: string; description: string; disabled?: boolean; redBean?: boolean };

export const categories: Category[] = [
  { label: '전체', description: '두 사람이 함께 준비할 일정을 한눈에 확인해요.' },
  { label: '웨딩홀', description: '방문할 웨딩홀과 상담 일정을 모아봐요.' },
  { label: '스드메', description: '스튜디오, 드레스, 메이크업 준비를 확인해요.' },
];

export const moreCategories: Category[] = [
  ...categories,
  { label: '예물·예단', description: '서로에게 전할 선물을 준비해요.' },
  { label: '청첩장', description: '소중한 사람들에게 전할 초대를 준비해요.' },
  { label: '신혼여행', description: '함께 떠날 여행 일정을 확인해요.' },
  { label: '신혼집', description: '두 사람의 새로운 공간을 준비해요.' },
  { label: '본식', description: '결혼식 당일에 필요한 준비를 확인해요.' },
];

export function CategoryExample({
  items = categories, size = 'large', fluid = false, itemGap, label = '결혼 준비',
}: { items?: Category[]; size?: TabSize; fluid?: boolean; itemGap?: number; label?: string }) {
  const [selected, setSelected] = useState(0);
  const id = useId();

  return (
    <div className="tab-doc-example">
      <Tab size={size} fluid={fluid} itemGap={itemGap} onChange={setSelected} aria-label={label}>
        {items.map((item, index) => (
          <Tab.Item
            key={item.label}
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel-${index}`}
            selected={selected === index}
            disabled={item.disabled}
            redBean={item.redBean}
          >{item.label}</Tab.Item>
        ))}
      </Tab>
      {items.map((item, index) => (
        <div
          key={item.label}
          id={`${id}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`}
          hidden={selected !== index}
          tabIndex={0}
          className="tab-doc-panel"
        >
          <strong>{item.label}</strong>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}

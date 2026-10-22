import { useState } from 'react';
import { ScrollFog } from '../../../../../components/scroll-fog';
import type { ScrollFogPlacement, ScrollFogProps } from '../../../../../components/scroll-fog';

const tasks = ['예산 계획하기', '웨딩홀 둘러보기', '스튜디오 비교하기', '드레스 골라보기', '메이크업 상담하기', '청첩장 준비하기', '신혼여행 계획하기', '예물 알아보기', '하객 명단 정리하기', '본식 일정 확인하기', '부케 고르기', '준비 마무리하기'];

export function ScrollExample({
  placement = ['top', 'bottom'], size = 20, sizes, hideScrollBar = false,
  surface = 'default', label = '결혼 준비 체크리스트',
}: Pick<ScrollFogProps, 'size' | 'sizes' | 'hideScrollBar'> & {
  placement?: ScrollFogPlacement[];
  surface?: 'default' | 'basement' | 'brand';
  label?: string;
}) {
  const [selected, setSelected] = useState<string[]>([]);
  const horizontal = placement.some((edge) => edge === 'left' || edge === 'right');
  const vertical = placement.some((edge) => edge === 'top' || edge === 'bottom');
  const padding = (edge: ScrollFogPlacement) => placement.includes(edge) ? Math.max(20, sizes?.[edge] ?? size) : 16;

  return (
    <div className="scroll-fog-doc-example" data-surface={surface}>
      <ScrollFog placement={placement} size={size} sizes={sizes} hideScrollBar={hideScrollBar} aria-label={label} role="region">
        <div
          className="scroll-fog-doc-items"
          data-layout={horizontal ? vertical ? 'grid' : 'horizontal' : 'vertical'}
          style={{ padding: `${padding('top')}px ${padding('right')}px ${padding('bottom')}px ${padding('left')}px` }}
        >
          {tasks.map((task, index) => (
            <button
              type="button" key={task} className="scroll-fog-doc-task"
              aria-pressed={selected.includes(task)}
              onClick={() => setSelected((previous) => previous.includes(task) ? previous.filter((item) => item !== task) : [...previous, task])}
            >
              <span className="scroll-fog-doc-number" aria-hidden="true">{selected.includes(task) ? '✓' : String(index + 1).padStart(2, '0')}</span>
              <span>{task}</span>
            </button>
          ))}
        </div>
      </ScrollFog>
    </div>
  );
}

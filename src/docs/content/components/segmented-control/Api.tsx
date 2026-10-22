const groupProps = [
  ['children', 'ReactNode', '—', '직접 배치한 SegmentedControl.Item. 배열과 조건부 렌더링을 지원해요. Fragment나 래퍼로 감싸지 않아요.'],
  ['value', 'string', '—', '외부에서 관리하는 선택값. onChange와 함께 사용해요.'],
  ['defaultValue', 'string', '—', '내부에서 관리할 초기 선택값. 생략하면 선택 없이 시작해요.'],
  ['onChange', '(value: string) => void', '—', '다른 활성 항목을 선택할 때 해당 항목의 value를 전달해요.'],
  ['size', "'small' | 'large'", "'small'", '그룹 안 항목들의 기본 크기'],
  ['alignment', "'fixed' | 'fluid'", "'fixed'", '균등 너비 또는 내용 너비와 가로 스크롤'],
  ['disabled', 'boolean', 'false', '그룹 전체의 클릭과 키보드 선택을 비활성화해요.'],
  ['aria-label / aria-labelledby', 'string', '—', '그룹의 접근성 이름. 둘 중 하나를 제공하세요.'],
  ['ref', 'Ref<HTMLDivElement>', '—', 'radiogroup 요소 참조'],
];
const itemProps = [
  ['value', 'string', '필수', '항목의 고유한 선택값'],
  ['children', 'ReactNode', '—', '항목의 문구 또는 아이콘'],
  ['size', "'small' | 'large'", '그룹의 size', '개별 항목 크기. 일반적으로 그룹의 크기를 그대로 사용해요.'],
  ['disabled', 'boolean', 'false', '해당 항목의 클릭과 키보드 이동을 비활성화해요.'],
  ['aria-disabled', 'boolean | "true" | "false"', '—', 'true이면 선택과 키보드 이동에서 제외해요.'],
  ['ref', 'Ref<HTMLButtonElement>', '—', '실제 button 요소 참조'],
];

function PropsTable({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <div>
      <h3 className="segmented-doc-label">{title}</h3>
      <div className="segmented-doc-table-wrap" tabIndex={0} role="region" aria-label={`${title} 속성 표`}>
        <table className="segmented-doc-table">
          <thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
          <tbody>{rows.map(([name, type, defaultValue, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{defaultValue}</code></td><td>{description}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}

export function Api() {
  return (
    <div className="segmented-doc">
      <p className="segmented-doc-intro">SegmentedControl은 div, SegmentedControl.Item은 type="button"인 버튼으로 렌더링해요. className, style, aria-* 등 표준 HTML 속성과 ref를 전달할 수 있어요. role, aria-checked와 항목의 tabIndex는 내부에서 관리해요.</p>
      <pre className="segmented-doc-code"><code>{`import { useState } from 'react';
import { SegmentedControl } from './components/segmented-control';
import type {
  SegmentedControlProps, SegmentedControlItemProps,
  SegmentedControlSize, SegmentedControlAlignment,
} from './components/segmented-control';

function ScheduleFilter() {
  const [value, setValue] = useState('all');

  return (
    <SegmentedControl
      value={value}
      onChange={setValue}
      size="large"
      aria-label="일정 필터"
    >
      <SegmentedControl.Item value="all">전체</SegmentedControl.Item>
      <SegmentedControl.Item value="upcoming">진행 중</SegmentedControl.Item>
      <SegmentedControl.Item value="done">완료</SegmentedControl.Item>
    </SegmentedControl>
  );
}`}</code></pre>
      <div className="segmented-doc-stack">
        <PropsTable title="SegmentedControlProps" rows={groupProps} />
        <PropsTable title="SegmentedControlItemProps" rows={itemProps} />
      </div>
      <p className="segmented-doc-note">선택된 항목을 다시 누르면 onChange를 호출하지 않아요. 항목의 onClick에서 preventDefault()를 호출하면 선택 변경을 막을 수 있어요. 내부 상태 모드에서도 onChange로 변경값을 받을 수 있어요. HTML 폼의 네이티브 radio input은 아니므로 자동 제출이나 form.reset()은 지원하지 않아요.</p>
    </div>
  );
}

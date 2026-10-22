const tabProps = [
  ['children', 'ReactNode', '—', '직접 배치한 Tab.Item. 배열과 조건부 렌더링을 지원하며 Fragment나 래퍼로 감싸지 않아요.'],
  ['onChange', '(index: number, key?: string | number) => void', '필수', '다른 활성 탭을 선택하면 인덱스와 해당 Item의 React key를 전달해요.'],
  ['size', "'small' | 'large'", "'large'", '탭의 최소 높이, 여백과 글자 크기'],
  ['fluid', 'boolean', 'false', '내용 너비로 배치하고 넘치는 항목은 가로로 스크롤'],
  ['itemGap', 'number', '0', '항목 사이 간격(px). 음수는 0으로 적용해요.'],
  ['ariaLabel', 'string', '—', '그룹 이름. 표준 aria-label을 지정하면 우선 적용해요.'],
  ['ref', 'Ref<HTMLDivElement>', '—', '스크롤 영역인 tablist 요소 참조'],
];

const itemProps = [
  ['selected', 'boolean', '필수', '선택 여부. 모든 항목 중 하나만 true로 지정해요.'],
  ['redBean', 'boolean', 'false', '업데이트 점과 보조 기술용 “업데이트 있음” 텍스트'],
  ['disabled', 'boolean', 'false', '네이티브 비활성화. 클릭과 방향키 이동에서 제외해요.'],
  ['children', 'ReactNode', '—', '탭의 문구 또는 아이콘'],
  ['id / aria-controls', 'string', '자동 ID / —', '탭 ID와 연결할 패널 ID. 패널 연결 시 id를 명시하세요.'],
  ['ref', 'Ref<HTMLButtonElement>', '—', '실제 button 요소 참조'],
];

function PropsTable({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <>
      <h3 className="tab-doc-label">{title}</h3>
      <div className="tab-doc-table-wrap" tabIndex={0} role="region" aria-label={`${title} 속성 표`}>
        <table className="tab-doc-table">
          <thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
          <tbody>{rows.map(([name, type, defaultValue, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{defaultValue}</code></td><td>{description}</td></tr>)}</tbody>
        </table>
      </div>
    </>
  );
}

export function Api() {
  return (
    <div className="tab-doc">
      <p className="tab-doc-intro">Tab은 선택 상태를 외부에서 관리하는 컴포넌트예요. Tab은 div, Tab.Item은 type="button"인 버튼으로 렌더링해요. className, style, aria-* 등 표준 HTML 속성과 ref를 전달할 수 있어요. role과 aria-selected, roving tabIndex는 내부에서 관리해요.</p>
      <pre className="tab-doc-code"><code>{`import { useId, useState } from 'react';
import { Tab } from './components/tab';
import type { TabProps, TabItemProps, TabSize } from './components/tab';

function PreparationTabs() {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const items = [
    { label: '전체', content: '모든 준비 일정' },
    { label: '웨딩홀', content: '웨딩홀 상담 일정' },
    { label: '스드메', content: '스드메 준비 일정' },
  ];

  return (
    <>
      <Tab onChange={setSelected} aria-label="결혼 준비">
        {items.map((item, index) => (
          <Tab.Item
            key={item.label}
            id={\`\${id}-tab-\${index}\`}
            aria-controls={\`\${id}-panel-\${index}\`}
            selected={selected === index}
          >{item.label}</Tab.Item>
        ))}
      </Tab>
      {items.map((item, index) => (
        <div
          key={item.label}
          id={\`\${id}-panel-\${index}\`}
          role="tabpanel"
          aria-labelledby={\`\${id}-tab-\${index}\`}
          hidden={selected !== index}
          tabIndex={0}
        >{item.content}</div>
      ))}
    </>
  );
}`}</code></pre>
      <div className="tab-doc-stack">
        <div><PropsTable title="TabProps" rows={tabProps} /></div>
        <div><PropsTable title="TabItemProps" rows={itemProps} /></div>
      </div>
      <p className="tab-doc-note">선택된 항목을 다시 누르면 onChange를 호출하지 않아요. Item의 onClick에서 preventDefault()를 호출하면 선택 변경을 막을 수 있어요. aria-disabled="true"도 선택과 키보드 이동에서 제외해요. 아이템을 삭제하거나 비활성화할 때는 외부 선택값도 유효한 항목으로 갱신해주세요.</p>
    </div>
  );
}

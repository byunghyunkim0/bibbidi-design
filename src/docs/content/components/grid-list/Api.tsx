const tables = [
  {
    title: 'GridListProps',
    rows: [
      ['column', '1 | 2 | 3', '3', '균등하게 배치할 열 개수. 화면 너비에 따라 자동으로 바뀌지 않아요.'],
      ['children', 'ReactNode', '—', '목록에 배치할 GridList.Item 요소'],
      ['aria-label / aria-labelledby', 'string', '—', '목록의 접근 가능한 이름'],
      ['className / style', 'string / CSSProperties', '—', 'ul 요소의 클래스와 스타일'],
      ['ref', 'Ref<HTMLUListElement>', '—', '목록 요소 참조'],
    ],
  },
  {
    title: 'GridListItemProps',
    rows: [
      ['image (필수)', 'ReactNode', '—', '텍스트 위에 표시할 이미지나 아이콘. 크기를 직접 지정하며, 접근성 트리에서는 숨겨져요.'],
      ['children', 'ReactNode', '—', '항목의 이름. 긴 문구는 줄바꿈돼요.'],
      ['onClick', 'MouseEventHandler<HTMLButtonElement>', '—', '마우스·터치·키보드로 항목을 실행할 때 호출해요.'],
      ['disabled', 'boolean', 'false', '초점과 실행을 막고 비활성화 스타일을 표시해요.'],
      ['aria-disabled', 'boolean | "true" | "false"', '—', 'true이면 탭 순서를 유지하면서 실행과 확대 피드백을 막아요.'],
      ['className / style', 'string / CSSProperties', '—', 'li 내부의 button 요소에 적용해요.'],
      ['ref', 'Ref<HTMLButtonElement>', '—', '버튼 요소 참조. focus() 등을 사용할 수 있어요.'],
    ],
  },
];

export function Api() {
  return (
    <div className="grid-list-doc">
      <p className="grid-list-doc-intro">GridList는 표준 ul 속성을, GridList.Item은 type을 제외한 표준 button 속성을 지원해요. Item은 항상 type="button"으로 렌더링돼요. GridListColumn, GridListProps, GridListItemProps 타입을 함께 내보내요.</p>
      <pre className="grid-list-doc-code"><code>{`import { GridList } from './components/grid-list';
import type { GridListProps, GridListItemProps, GridListColumn } from './components/grid-list';

<GridList column={3} aria-label="준비 메뉴">
  <GridList.Item
    image={<img src="/icons/calendar.svg" alt="" width={24} height={24} />}
    onClick={() => openSchedule()}
  >
    준비 일정
  </GridList.Item>
</GridList>`}</code></pre>
      {tables.map(({ title, rows }) => (
        <div key={title}>
          <h3 className="grid-list-doc-label grid-list-doc-api-title">{title}</h3>
          <div className="grid-list-doc-table-wrap" tabIndex={0} role="region" aria-label={`${title} 속성 표`}>
            <table className="grid-list-doc-table">
              <thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
              <tbody>{rows.map(([name, type, defaultValue, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{defaultValue}</code></td><td>{description}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}

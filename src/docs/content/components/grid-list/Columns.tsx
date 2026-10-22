import { useState } from 'react';
import type { GridListColumn } from '../../../../components/grid-list';
import { GridExample } from './examples/GridExample';

const layouts: { column: GridListColumn; description: string; count: number }[] = [
  { column: 1, description: '한 항목을 넓게 보여주거나 긴 이름의 메뉴를 배치할 때 사용해요.', count: 2 },
  { column: 2, description: '항목마다 여유 있는 너비가 필요할 때 사용해요. 마지막 행도 앞선 행과 같은 너비로 정렬해요.', count: 3 },
  { column: 3, description: '짧은 이름의 메뉴나 카테고리를 한눈에 보여줄 때 사용해요. 열 개수를 생략하면 3열로 표시돼요.', count: 5 },
];

export function Columns() {
  const [activated, setActivated] = useState('');

  return (
    <div className="grid-list-doc grid-list-doc-stack">
      {layouts.map(({ column, description, count }) => (
        <div key={column}>
          <h3 className="grid-list-doc-label">{column}열 그리드</h3>
          <p className="grid-list-doc-intro">{description}</p>
          <GridExample column={column} count={count} label={`${column}열 메뉴 예제`} onActivate={(label) => setActivated(`${column}열 · ${label} 메뉴를 실행했어요.`)} />
          <pre className="grid-list-doc-code"><code>{`<GridList column={${column}} aria-label="준비 메뉴">
  {/* GridList.Item */}
</GridList>`}</code></pre>
        </div>
      ))}
      <p className="grid-list-doc-feedback" role="status">{activated}</p>
    </div>
  );
}

import { useState } from 'react';
import type { GridListColumn } from '../../../../components/grid-list';
import { Preview } from '../../../components/Preview';
import { GridExample } from './examples/GridExample';

export function Playground() {
  const [column, setColumn] = useState<GridListColumn>(3);
  const [disabled, setDisabled] = useState(false);
  const [activated, setActivated] = useState('');

  return (
    <div className="grid-list-doc">
      <Preview title="Grid List" caption="열 개수를 바꾸고 항목을 눌러보세요" status={`${column} columns`}>
        <div className="grid-list-doc-playground">
          <GridExample column={column} disabled={disabled} label="결혼 준비 메뉴" onActivate={setActivated} />
          <p className="grid-list-doc-feedback" role="status">{activated ? `${activated} 메뉴를 실행했어요.` : '항목을 누르면 실행 결과를 확인할 수 있어요.'}</p>
        </div>
      </Preview>
      <div className="grid-list-doc-controls">
        <label>열 개수<select value={column} onChange={(event) => setColumn(Number(event.target.value) as GridListColumn)}>
          {[1, 2, 3].map((value) => <option key={value} value={value}>{value}열</option>)}
        </select></label>
        <label><input type="checkbox" checked={disabled} onChange={(event) => setDisabled(event.target.checked)} />웨딩홀 비활성화</label>
      </div>
      <pre className="grid-list-doc-code"><code>{`<GridList column={${column}} aria-label="결혼 준비 메뉴">
  <GridList.Item image={<CalendarDays size={24} />} onClick={openSchedule}>
    준비 일정
  </GridList.Item>
  <GridList.Item image={<MapPin size={24} />}${disabled ? ' disabled' : ''} onClick={openVenue}>
    웨딩홀
  </GridList.Item>
  <GridList.Item image={<Camera size={24} />} onClick={openStudio}>
    스튜디오
  </GridList.Item>
</GridList>`}</code></pre>
    </div>
  );
}

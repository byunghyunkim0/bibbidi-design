import { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { ListRow, type ListRowVerticalPadding } from '../../../../components/list-row';
import { Badge } from '../../../../components/badge';
import { Preview } from '../../../components/Preview';

export function Playground() {
  const [lines, setLines] = useState('2');
  const [padding, setPadding] = useState<ListRowVerticalPadding>('medium');
  const [left, setLeft] = useState(true);
  const [arrow, setArrow] = useState(true);
  const [selected, setSelected] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [touch, setTouch] = useState(true);
  const [count, setCount] = useState(0);

  return <div className="list-row-doc">
    <Preview title="List Row" caption="옵션을 바꾸고 행을 눌러보세요" status={`${lines} lines · ${padding}`}>
      <div className="list-row-doc-playground">
        <div className="list-row-doc-surface">
          <ListRow border="none" verticalPadding={padding} selected={selected} disabled={disabled} withTouchEffect={touch} withArrow={arrow}
            left={left ? <ListRow.Asset aria-hidden="true"><CalendarDays size={22} /></ListRow.Asset> : undefined}
            contents={<ListRow.Texts top="웨딩홀 방문 일정" middle={lines === '3' ? '10월 31일 토요일 · 오후 2시' : undefined} bottom={lines !== '1' ? '방문 전에 예약 정보를 확인해요' : undefined} />}
            right={<Badge size="xsmall" color="positive">예약 완료</Badge>}
            onClick={() => setCount((value) => value + 1)} />
        </div>
        <p className="list-row-doc-feedback" role="status">{count ? `일정 확인을 ${count}회 실행했어요.` : '마우스, 터치 또는 Enter·Space로 실행할 수 있어요.'}</p>
      </div>
    </Preview>
    <div className="list-row-doc-controls">
      <label>텍스트 구성<select value={lines} onChange={(event) => setLines(event.target.value)}><option value="1">1단</option><option value="2">2단</option><option value="3">3단</option></select></label>
      <label>상하 여백<select value={padding} onChange={(event) => setPadding(event.target.value as ListRowVerticalPadding)}>{['small', 'medium', 'large', 'xlarge'].map((value) => <option key={value}>{value}</option>)}</select></label>
      <label><input type="checkbox" checked={left} onChange={(event) => setLeft(event.target.checked)} />왼쪽 에셋</label>
      <label><input type="checkbox" checked={arrow} onChange={(event) => setArrow(event.target.checked)} />화살표</label>
      <label><input type="checkbox" checked={touch} onChange={(event) => setTouch(event.target.checked)} />터치 효과</label>
      <label><input type="checkbox" checked={selected} onChange={(event) => setSelected(event.target.checked)} />선택 상태</label>
      <label><input type="checkbox" checked={disabled} onChange={(event) => setDisabled(event.target.checked)} />비활성화</label>
    </div>
    <pre className="list-row-doc-code"><code>{`<ListRow
  border="none"
  verticalPadding="${padding}"${selected ? '\n  selected' : ''}${disabled ? '\n  disabled' : ''}
  withArrow={${arrow}}
  withTouchEffect={${touch}}${left ? '\n  left={<ListRow.Asset aria-hidden="true"><CalendarDays size={22} /></ListRow.Asset>}' : ''}
  contents={<ListRow.Texts
    top="웨딩홀 방문 일정"${lines === '3' ? '\n    middle="10월 31일 토요일 · 오후 2시"' : ''}${lines !== '1' ? '\n    bottom="방문 전에 예약 정보를 확인해요"' : ''}
  />}
  right={<Badge size="xsmall" color="positive">예약 완료</Badge>}
  onClick={openSchedule}
/>`}</code></pre>
  </div>;
}

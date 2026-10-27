import { useId, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { ListFooter } from '../../../../components/list-footer';
import { ListHeader } from '../../../../components/list-header';
import { ListRow } from '../../../../components/list-row';
import { Preview } from '../../../components/Preview';

const appointments = [
  ['웨딩홀 방문', '10월 30일 · 오후 2시'],
  ['계약 조건 확인', '11월 2일 · 온라인'],
  ['스튜디오 상담', '11월 7일 · 오전 11시'],
  ['드레스 피팅', '11월 14일 · 오후 1시'],
];

export function Playground() {
  const titleId = useId();
  const listId = useId();
  const [expanded, setExpanded] = useState(false);
  const [icon, setIcon] = useState(true);
  const [inset, setInset] = useState(false);
  const padding = inset ? 'none' : 'medium';
  return <div className="list-footer-doc">
    <div className="list-footer-doc-controls">
      <label><input type="checkbox" checked={icon} onChange={(event) => setIcon(event.target.checked)} />아이콘 표시</label>
      <label><input type="checkbox" checked={inset} onChange={(event) => setInset(event.target.checked)} />부모가 여백 제공</label>
    </div>
    <Preview title="List Footer" caption="목록 아래의 버튼으로 일정을 펼치고 접어 보세요.">
      <section className="list-footer-doc-surface" data-inset={inset || undefined} aria-labelledby={titleId}>
        <ListHeader title="준비 일정" titleId={titleId} headingLevel={3} horizontalPadding={padding} />
        <ul id={listId} className="list-footer-doc-list">
          {appointments.slice(0, expanded ? appointments.length : 2).map(([title, date], index) => <li key={title}>
            <ListRow border={index === 0 ? 'none' : 'indented'} horizontalPadding={padding} contents={<ListRow.Texts top={title} bottom={date} />} />
          </li>)}
        </ul>
        <ListFooter border="indented" horizontalPadding={padding}
          icon={icon ? expanded ? <ChevronUp /> : <ChevronDown /> : undefined}
          aria-label={expanded ? '준비 일정 접기' : '준비 일정 2개 더 보기'}
          aria-controls={listId} aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}>
          {expanded ? '접기' : '일정 2개 더 보기'}
        </ListFooter>
      </section>
    </Preview>
    <pre className="list-footer-doc-code"><code>{`<section aria-labelledby="schedule-title">
  <ListHeader title="준비 일정" titleId="schedule-title" />
  <ul id="schedule-list">{visibleAppointments}</ul>
  <ListFooter border="indented"
    icon={expanded ? <ChevronUp /> : <ChevronDown />}
    aria-label={expanded ? '준비 일정 접기' : '준비 일정 2개 더 보기'}
    aria-controls="schedule-list" aria-expanded={expanded}
    onClick={() => setExpanded(value => !value)}>
    {expanded ? '접기' : '일정 2개 더 보기'}
  </ListFooter>
</section>`}</code></pre>
  </div>;
}

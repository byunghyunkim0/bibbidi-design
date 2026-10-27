import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '../../../../components/button';
import { ListHeader } from '../../../../components/list-header';
import { ListRow } from '../../../../components/list-row';
import { Preview } from '../../../components/Preview';

export function Playground() {
  const titleId = useId();
  const [description, setDescription] = useState(false);
  const [longTitle, setLongTitle] = useState(false);
  const [inset, setInset] = useState(false);
  const [feedback, setFeedback] = useState('');
  const padding = inset ? 'none' : 'medium';
  return <div className="list-header-doc">
    <div className="list-header-doc-controls">
      <label><input type="checkbox" checked={description} onChange={(event) => setDescription(event.target.checked)} />설명 표시</label>
      <label><input type="checkbox" checked={longTitle} onChange={(event) => setLongTitle(event.target.checked)} />긴 제목</label>
      <label><input type="checkbox" checked={inset} onChange={(event) => setInset(event.target.checked)} />부모가 여백 제공</label>
    </div>
    <Preview title="List Header" caption="헤더와 행의 콘텐츠 시작선을 맞춰요.">
      <section className="list-header-doc-surface" data-inset={inset || undefined} aria-labelledby={titleId}>
        <ListHeader
          title={longTitle ? '두 사람이 함께 확인하고 관리할 결혼 준비 일정 2개' : '일정 2개'}
          titleId={titleId}
          headingLevel={3}
          horizontalPadding={padding}
          description={description ? '할 일에 필요한 날짜와 장소를 확인해요.' : undefined}
          right={<Button size="small" variant="weak" onClick={() => setFeedback('일정 추가를 선택했어요.')}><Plus size={16} aria-hidden="true" />일정 추가</Button>}
        />
        <ul className="list-header-doc-list" aria-label="미리보기 일정">
          <li><ListRow border="none" horizontalPadding={padding} contents={<ListRow.Texts top="웨딩홀 방문" bottom="10월 30일 · 오후 2시" />} /></li>
          <li><ListRow horizontalPadding={padding} contents={<ListRow.Texts top="계약 조건 확인" bottom="11월 2일 · 온라인" />} /></li>
        </ul>
      </section>
    </Preview>
    <p className="list-header-doc-feedback" role="status">{feedback}</p>
  </div>;
}

import { useId, useState } from 'react';
import { Panel } from '../../../../components/panel';
import { Button } from '../../../../components/button';
import { TextField } from '../../../../components/text-field';
import { ListRow } from '../../../../components/list-row';
import { Result } from '../../../../components/result';
import { Preview } from '../../../components/Preview';

export function Playground() {
  const [editing, setEditing] = useState(false);
  const [long, setLong] = useState(false);
  const [title, setTitle] = useState('웨딩홀 방문');
  const [feedback, setFeedback] = useState('');
  const titleId = useId();
  return <div className="panel-doc">
    <Preview title="Panel" caption="상세·작성 구성을 바꾸고 긴 본문의 스크롤을 확인해보세요">
      <div className="panel-doc-stage">
        <aside aria-labelledby={titleId} className="panel-doc-device">
          <form className="panel-doc-form" onSubmit={event => { event.preventDefault(); setFeedback(`${title} 내용을 확인했어요.`); }}>
            <Panel header={<Panel.Header title={editing ? '할 일 수정' : title} titleId={titleId} subtitle="예식장"
              actions={<Button size="small" variant="weak" color="dark" onClick={() => setEditing(!editing)}>{editing ? '상세' : '수정'}</Button>} />}
              footer={editing ? <><Button color="dark" variant="weak" onClick={() => setEditing(false)}>취소</Button><Button type="submit">저장</Button></> : undefined}>
              {editing ? <TextField label="제목" value={title} onChange={event => setTitle(event.target.value)} /> : <>
                <ListRow contents={<ListRow.Texts top="카테고리" />} right="예식장" border="none" />
                <ListRow contents={<ListRow.Texts top="상태" />} right="진행 전" />
                <Result headingLevel={3} title="등록된 일정이 없어요" />
              </>}
              {long && Array.from({ length: 12 }, (_, index) => <ListRow key={index} contents={<ListRow.Texts top={`확인할 항목 ${index + 1}`} bottom="방문 전에 함께 확인해 주세요." />} />)}
            </Panel>
          </form>
        </aside>
      </div>
    </Preview>
    <div className="panel-doc-controls">
      <label><input type="checkbox" checked={editing} onChange={event => setEditing(event.target.checked)} />작성 화면</label>
      <label><input type="checkbox" checked={long} onChange={event => setLong(event.target.checked)} />긴 본문</label>
    </div>
    <p role="status">{feedback || '예제의 입력값은 페이지를 이동하면 초기화돼요.'}</p>
  </div>;
}

import { useId, useState } from 'react';
import { Bell, CalendarDays, Heart, MapPin } from 'lucide-react';
import { ListRow } from '../../../../components/list-row';
import { Switch } from '../../../../components/switch';
import { IconButton } from '../../../../components/icon-button';
import { Badge } from '../../../../components/badge';

export function Composition() {
  const labelId = useId();
  const [notifications, setNotifications] = useState(true);
  const [saved, setSaved] = useState(false);
  return <div className="list-row-doc list-row-doc-stack">
    <p className="list-row-doc-intro">left는 항목을 식별하는 이미지·아이콘, contents는 주요 내용, right는 상태나 보조 동작을 담아요. 필요한 영역만 사용하며 본문이 남은 너비를 채워요.</p>
    <div className="list-row-doc-anatomy" aria-label="List Row의 세 영역">
      <div><code>left</code><span>식별과 분류</span></div><div><code>contents</code><span>제목과 설명</span></div><div><code>right</code><span>보조 정보·동작</span></div>
    </div>
    <div className="list-row-doc-comparison">
      <div><h3 className="list-row-doc-label">에셋 · 아이콘, 이미지, 짧은 텍스트</h3><div className="list-row-doc-surface">
        <ListRow border="none" left={<ListRow.Asset aria-hidden="true"><CalendarDays size={22} /></ListRow.Asset>} contents={<ListRow.Texts top="준비 일정" bottom="다음 약속과 할 일을 확인해요" />} />
        <ListRow left={<ListRow.Asset shape="circle" aria-hidden="true"><MapPin size={22} /></ListRow.Asset>} contents={<ListRow.Texts top="방문할 공간" bottom="장소를 빠르게 구분해요" />} />
        <ListRow left={<ListRow.Asset shape="card" aria-hidden="true">D-30</ListRow.Asset>} contents={<ListRow.Texts top="예식 한 달 전" bottom="예약 정보를 다시 확인해요" />} />
      </div></div>
      <div><h3 className="list-row-doc-label">오른쪽 · 상태와 독립적인 동작</h3><div className="list-row-doc-surface">
        <ListRow border="none" contents={<ListRow.Texts top="방문 예약" />} right={<Badge size="small" color="positive">확정</Badge>} />
        <ListRow left={<Bell size={20} aria-hidden="true" />} contents={<ListRow.Texts top={<span id={labelId}>일정 알림</span>} />} right={<Switch aria-labelledby={labelId} checked={notifications} onChange={(_, checked) => setNotifications(checked)} />} />
        <ListRow contents={<ListRow.Texts top="마음에 드는 웨딩홀" />} right={<IconButton icon={<Heart fill={saved ? 'currentColor' : 'none'} />} aria-label="웨딩홀 저장" aria-pressed={saved} onClick={() => setSaved((value) => !value)} />} />
      </div></div>
    </div>
    <p className="list-row-doc-note">Asset 안에는 아이콘, img 또는 텍스트를 넣어요. 이미지의 크롭은 object-fit: cover를 사용해요. original은 배경과 마스킹을 제거하되 크기 틀은 유지해요. 기존 Switch·IconButton은 right에 그대로 조합할 수 있어요.</p>
    <pre className="list-row-doc-code"><code>{`<ListRow
  contents={<ListRow.Texts top={<span id="notification-label">일정 알림</span>} />}
  right={<Switch aria-labelledby="notification-label" checked={enabled}
    onChange={(_, checked) => setEnabled(checked)} />}
/>`}</code></pre>
    <p className="list-row-doc-note">독립적인 컨트롤을 넣을 때는 행의 onClick을 지정하지 않아요. 행 전체가 버튼이면 내부에는 텍스트와 장식용 요소만 배치해요.</p>
  </div>;
}

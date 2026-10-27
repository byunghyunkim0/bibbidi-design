import { useEffect, useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { ListFooter } from '../../../../components/list-footer';
import { ListRow } from '../../../../components/list-row';
import { Preview } from '../../../components/Preview';

export function States() {
  const listId = useId();
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(() => { setLoaded(true); setLoading(false); }, 1200);
    return () => window.clearTimeout(timer);
  }, [loading]);
  return <div className="list-footer-doc">
    <p>loading은 아이콘 자리에 로딩 표시를 보여 주고 반복 실행을 막아요. 버튼은 포커스를 유지하며 aria-busy와 aria-disabled를 전달해요. 요청·오류·다음 페이지 유무는 사용처에서 관리해요.</p>
    <Preview title="추가 항목 불러오기" caption="예시에서는 잠시 기다린 뒤 일정 하나를 추가해요.">
      <div className="list-footer-doc-surface">
        <ul id={listId} className="list-footer-doc-list" aria-label="불러온 준비 일정" aria-busy={loading}>
          <li><ListRow border="none" contents={<ListRow.Texts top="웨딩홀 방문" bottom="10월 30일 · 오후 2시" />} /></li>
          {loaded && <li><ListRow contents={<ListRow.Texts top="스튜디오 상담" bottom="11월 7일 · 오전 11시" />} /></li>}
        </ul>
        <ListFooter loading={loading} aria-disabled={loaded} icon={<Plus />}
          aria-controls={listId} onClick={() => setLoading(true)}>
          {loading ? '일정 불러오는 중' : loaded ? '모든 일정을 확인했어요' : '준비 일정 더 불러오기'}
        </ListFooter>
      </div>
    </Preview>
    <p className="list-footer-doc-feedback" role="status">{loading ? '추가 일정을 불러오고 있어요.' : loaded ? '일정 1개를 추가했어요. 모든 일정을 불러왔어요.' : ''}</p>
    <p>이 예시는 완료 후 aria-disabled로 버튼을 비활성화하고 포커스를 유지해요. disabled로 처음부터 사용할 수 없는 버튼을 표시하면 Tab 순서에서 제외돼요. 남은 항목이 없어 버튼을 제거할 때는 목록의 적절한 위치로 포커스를 옮겨요. 오류가 나면 기존 목록을 유지하고 이유와 재시도 동작을 제공하세요.</p>
    <pre className="list-footer-doc-code"><code>{`<ListFooter loading={isFetching} aria-disabled={!hasNextPage}
  aria-controls="schedule-list" onClick={fetchNextPage}>
  {isFetching ? '일정 불러오는 중' : '준비 일정 더 불러오기'}
</ListFooter>
<p role="status">{loadMessage}</p>`}</code></pre>
  </div>;
}

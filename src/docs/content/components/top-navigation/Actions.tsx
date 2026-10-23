import { useState } from 'react';
import { Ellipsis, Heart, Share2 } from 'lucide-react';
import { TopNavigation } from '../../../../components/top-navigation';
import { Menu } from '../../../../components/menu';
import { Preview } from '../../../components/Preview';

export function Actions() {
  const [liked, setLiked] = useState(false);
  const [feedback, setFeedback] = useState('공유·더보기·저장 버튼을 눌러보세요.');
  const [saving, setSaving] = useState(false);
  return <div className="top-navigation-doc top-navigation-doc-stack">
    <p className="top-navigation-doc-intro">우측에는 아이콘 액션 1~2개 또는 텍스트 액션 1개를 권장해요. 주요 동작을 먼저 보여주고 나머지는 Menu의 더보기로 모아요. IconButton은 기존 컴포넌트를 재사용하며, 모든 액션은 최소 44px의 터치 영역을 가져요.</p>
    <Preview title="Actions" caption="아이콘 · 더보기 메뉴 · 텍스트 버튼을 조합해요">
      <div className="top-navigation-doc-bars">
        <div><h3 className="top-navigation-doc-example-label">아이콘과 더보기</h3><TopNavigation title="웨딩홀 상세" headingLevel={2} sticky={false}
          leading={<TopNavigation.BackButton onClick={() => setFeedback('이전 화면을 선택했어요.')} />}
          actions={<><TopNavigation.IconButton icon={<Share2 />} aria-label="공유" onClick={() => setFeedback('공유를 선택했어요.')} />
            <Menu aria-label="상세 작업" placement="bottom-end" trigger={<TopNavigation.IconButton icon={<Ellipsis />} aria-label="상세 더보기" />}>
              <Menu.CheckboxItem prefix={<Heart />} checked={liked} onCheckedChange={setLiked}>관심 목록</Menu.CheckboxItem>
              <Menu.Separator /><Menu.Item onSelect={() => setFeedback('노트 작성을 선택했어요.')}>노트 작성</Menu.Item>
            </Menu></>} /></div>
        <div><h3 className="top-navigation-doc-example-label">저장 액션</h3><TopNavigation title="노트 편집" headingLevel={2} sticky={false} leading={<TopNavigation.CloseButton onClick={() => setFeedback('편집 종료를 선택했어요.')} />}
          actions={<TopNavigation.TextButton loading={saving} aria-label={saving ? '저장 중' : '저장'} onClick={() => { setSaving(true); setFeedback('저장 중에는 다시 누를 수 없어요. 아래에서 완료 상태로 바꿔보세요.'); }}>저장</TopNavigation.TextButton>} />
          <label className="top-navigation-doc-inline-check"><input type="checkbox" checked={saving} onChange={(event) => { setSaving(event.target.checked); setFeedback(event.target.checked ? '저장 중 상태예요.' : '저장 완료 상태예요.'); }} />저장 중</label>
        </div>
        <div><h3 className="top-navigation-doc-example-label">조건을 충족하기 전</h3><TopNavigation title="노트 작성" headingLevel={2} sticky={false} actions={<TopNavigation.TextButton disabled>저장</TopNavigation.TextButton>} /></div>
        <p className="top-navigation-doc-feedback" role="status">{feedback} {liked ? '관심 목록에 추가돼 있어요.' : ''}</p>
      </div>
    </Preview>
    <pre className="top-navigation-doc-code"><code>{`<TopNavigation title="노트 편집"
  leading={<TopNavigation.CloseButton onClick={closeEditor} />}
  actions={
    <TopNavigation.TextButton
      loading={saving} disabled={!canSave}
      aria-label={saving ? '저장 중' : '저장'}
      onClick={saveNote}>
      저장
    </TopNavigation.TextButton>
  }
/>`}</code></pre>
  </div>;
}

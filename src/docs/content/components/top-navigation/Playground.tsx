import { useState } from 'react';
import { Bell, Ellipsis, Heart, Pencil, Share2 } from 'lucide-react';
import { TopNavigation } from '../../../../components/top-navigation';
import type { TopNavigationTitleAlign } from '../../../../components/top-navigation';
import { Menu } from '../../../../components/menu';
import { Preview } from '../../../components/Preview';

export function Playground() {
  const [screen, setScreen] = useState('root');
  const [brand, setBrand] = useState(true);
  const [subtitle, setSubtitle] = useState(true);
  const [divider, setDivider] = useState(false);
  const [longTitle, setLongTitle] = useState(false);
  const [align, setAlign] = useState<TopNavigationTitleAlign>('center');
  const [liked, setLiked] = useState(false);
  const [feedback, setFeedback] = useState('상단 버튼을 눌러 동작을 확인해보세요.');
  const isRoot = screen === 'root';
  const isCompose = screen === 'compose';
  const heading = longTitle ? '두 사람이 함께 준비하는 소중한 예식의 모든 기록' : isRoot ? '우리의 결혼 준비' : isCompose ? '노트 작성' : '웨딩홀 상세';
  return <div className="top-navigation-doc">
    <Preview title="Top Navigation" caption="화면 유형과 제목·액션 구성을 바꿔보세요">
      <div className="top-navigation-doc-playground">
        <div className="top-navigation-doc-device">
          <TopNavigation headingLevel={2} sticky={false} variant={isRoot ? 'root' : 'standard'}
            title={isRoot && brand ? <TopNavigation.Brand href="#/top-navigation" onClick={(event) => { event.preventDefault(); setFeedback('홈 이동을 선택했어요.'); }} /> : heading}
            subtitle={subtitle ? isRoot ? '함께 준비하는 우리의 하루' : isCompose ? '준비 기록' : '서울 · 강남구' : undefined}
            titleAlign={isRoot ? 'start' : align} divider={divider}
            leading={isRoot ? undefined : isCompose
              ? <TopNavigation.CloseButton onClick={() => setFeedback('작성 흐름 닫기를 선택했어요.')} />
              : <TopNavigation.BackButton onClick={() => setFeedback('이전 화면 이동을 선택했어요.')} />}
            actions={isRoot ? <>
              <TopNavigation.IconButton icon={<Bell />} aria-label="알림" onClick={() => setFeedback('알림을 선택했어요.')} />
              <TopNavigation.IconButton icon={<Heart fill={liked ? 'currentColor' : 'none'} />} aria-label="관심 목록" aria-pressed={liked} onClick={() => { setLiked(!liked); setFeedback(liked ? '관심 표시를 해제했어요.' : '관심 표시를 켰어요.'); }} />
            </> : isCompose ? <TopNavigation.TextButton onClick={() => setFeedback('노트 저장을 선택했어요.')}>저장</TopNavigation.TextButton> : <>
              <TopNavigation.IconButton icon={<Share2 />} aria-label="웨딩홀 공유" onClick={() => setFeedback('공유를 선택했어요.')} />
              <Menu aria-label="웨딩홀 작업" placement="bottom-end" trigger={<TopNavigation.IconButton icon={<Ellipsis />} aria-label="웨딩홀 더보기" />}>
                <Menu.Label>웨딩홀</Menu.Label>
                <Menu.Item prefix={<Heart />} onSelect={() => setFeedback('관심 목록 추가를 선택했어요.')}>관심 목록에 추가</Menu.Item>
                <Menu.Item prefix={<Pencil />} onSelect={() => setFeedback('노트 작성을 선택했어요.')}>노트 작성하기</Menu.Item>
              </Menu>
            </>} />
          <div className="top-navigation-doc-device-body"><span className="top-navigation-doc-eyebrow">{isRoot ? 'OUR WEDDING' : isCompose ? 'WEDDING NOTE' : 'WEDDING PLACE'}</span>
            <h3>{isRoot ? '함께 준비하는 오늘' : isCompose ? '기억하고 싶은 순간' : '우리의 하루가 시작될 곳'}</h3>
            <p>{isRoot ? '할 일도, 설레는 순간도 하나씩 모아가요.' : isCompose ? '작성 흐름은 닫고, 기록은 저장해요.' : '마음에 드는 공간을 기록하고 함께 살펴봐요.'}</p>
            <div className="top-navigation-doc-sample-card"><span>{isRoot ? '이번 주의 준비' : isCompose ? '새 노트' : '공간 정보'}</span><strong>{isRoot ? '우리에게 맞는 웨딩홀 찾기' : isCompose ? '함께 나눈 이야기를 남겨요' : '차분한 분위기의 가든 웨딩'}</strong><i /></div>
          </div>
        </div>
        <p className="top-navigation-doc-feedback" role="status">{feedback}</p>
      </div>
    </Preview>
    <div className="top-navigation-doc-controls">
      <label>화면 유형<select aria-label="화면 유형" value={screen} onChange={(event) => { setScreen(event.target.value); setFeedback('상단 버튼을 눌러 동작을 확인해보세요.'); }}><option value="root">Root · 홈</option><option value="detail">Standard · 상세</option><option value="compose">Standard · 작성</option></select></label>
      {!isRoot && <label>제목 정렬<select aria-label="제목 정렬" value={align} onChange={(event) => setAlign(event.target.value as TopNavigationTitleAlign)}><option value="center">center · 가운데</option><option value="start">start · 시작</option></select></label>}
      {isRoot && <label className="top-navigation-doc-check"><input type="checkbox" checked={brand} onChange={(event) => setBrand(event.target.checked)} />브랜드 제목</label>}
      <label className="top-navigation-doc-check"><input type="checkbox" checked={subtitle} onChange={(event) => setSubtitle(event.target.checked)} />보조 설명</label>
      <label className="top-navigation-doc-check"><input type="checkbox" checked={divider} onChange={(event) => setDivider(event.target.checked)} />하단 구분선</label>
      {(!isRoot || !brand) && <label className="top-navigation-doc-check"><input type="checkbox" checked={longTitle} onChange={(event) => setLongTitle(event.target.checked)} />긴 제목</label>}
    </div>
    <pre className="top-navigation-doc-code"><code>{`<TopNavigation
  variant="${isRoot ? 'root' : 'standard'}"
  title={${isRoot && brand ? '<TopNavigation.Brand href="/" />' : `"${heading}"`}}${subtitle ? `\n  subtitle="${isRoot ? '함께 준비하는 우리의 하루' : isCompose ? '준비 기록' : '서울 · 강남구'}"` : ''}${!isRoot ? `\n  titleAlign="${align}"\n  leading={<TopNavigation.${isCompose ? 'Close' : 'Back'}Button onClick={${isCompose ? 'closeEditor' : 'goBack'}} />}` : ''}${divider ? '\n  divider' : ''}
  actions={${isCompose ? '<TopNavigation.TextButton onClick={saveNote}>저장</TopNavigation.TextButton>' : isRoot ? '<TopNavigation.IconButton icon={<Bell />} aria-label="알림" onClick={openNotifications} />' : '<TopNavigation.IconButton icon={<Share2 />} aria-label="공유" onClick={shareVenue} />'}}
/>`}</code></pre>
  </div>;
}

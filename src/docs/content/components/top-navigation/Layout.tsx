import { useState } from 'react';
import { Heart, Share2 } from 'lucide-react';
import { TopNavigation } from '../../../../components/top-navigation';
import { Preview } from '../../../components/Preview';

export function Layout() {
  const [feedback, setFeedback] = useState('목록 안을 스크롤해보세요.');
  return <div className="top-navigation-doc top-navigation-doc-stack">
    <p className="top-navigation-doc-intro">상단 바는 최소 64px 높이와 공통 글꼴 토큰을 사용해요. 제목·보조 설명은 각각 한 줄로 표시하고, 좌우 영역 사이에서 말줄임해요. Standard의 가운데 정렬은 더 넓은 쪽의 액션 영역을 양쪽에 확보해 실제 바 중앙을 유지해요.</p>
    <Preview title="Long title" caption="좁은 화면에서도 제목과 두 액션이 겹치지 않아요">
      <div className="top-navigation-doc-narrow">
        <TopNavigation title="두 사람이 함께 준비하는 소중한 예식의 모든 기록" subtitle="서울 강남구 · 마음에 담아둔 공간을 함께 확인해요" headingLevel={2} sticky={false}
          leading={<TopNavigation.BackButton onClick={() => setFeedback('이전 화면을 선택했어요.')} />}
          actions={<><TopNavigation.IconButton icon={<Heart />} aria-label="관심" onClick={() => setFeedback('관심을 선택했어요.')} /><TopNavigation.IconButton icon={<Share2 />} aria-label="기록 공유" onClick={() => setFeedback('기록 공유를 선택했어요.')} /></>} />
      </div>
    </Preview>
    <p className="top-navigation-doc-note">전체 제목은 화면의 주 콘텐츠에서도 확인할 수 있게 작성해요. headingLevel은 실제 페이지 제목 구조에 맞춰 지정하고, 본문에 h1이 있다면 'none'을 사용할 수 있어요.</p>
    <Preview title="Sticky navigation" caption="아래 목록 안에서 스크롤하면 상단 바가 고정돼요">
      <div className="top-navigation-doc-scroll" tabIndex={0} role="region" aria-label="상단 고정 탐색 예제">
        <TopNavigation title="우리의 준비 목록" headingLevel={2} divider leading={<TopNavigation.BackButton onClick={() => setFeedback('준비 목록의 이전 화면을 선택했어요.')} />} />
        <div className="top-navigation-doc-scroll-content"><p>하나씩 함께 준비해요</p>{['예식 날짜 정하기', '예산 이야기 나누기', '웨딩홀 후보 모으기', '방문 일정 잡기', '스튜디오 살펴보기', '드레스 취향 모으기', '청첩장 준비하기', '소중한 사람 초대하기'].map((item, index) => <div key={item}><span>{String(index + 1).padStart(2, '0')}</span><strong>{item}</strong><i aria-hidden="true" /></div>)}</div>
      </div>
    </Preview>
    <p className="top-navigation-doc-feedback" role="status">{feedback}</p>
    <pre className="top-navigation-doc-code"><code>{`// 가장 가까운 스크롤 컨테이너 상단에 고정돼요.
<TopNavigation title="우리의 준비 목록" sticky divider />

// 다른 고정 헤더 아래에 배치할 때
<TopNavigation title="웨딩홀 상세"
  style={{ '--top-navigation-offset': '64px' } as React.CSSProperties}
/>

// 뷰포트 최상단의 안전 영역을 이 헤더가 담당할 때
<TopNavigation title="우리의 준비 목록" safeArea />`}</code></pre>
  </div>;
}

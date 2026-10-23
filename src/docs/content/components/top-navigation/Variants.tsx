import { useState } from 'react';
import { Bell } from 'lucide-react';
import { TopNavigation } from '../../../../components/top-navigation';
import { Preview } from '../../../components/Preview';

export function Variants() {
  const [feedback, setFeedback] = useState('뒤로가기와 닫기의 역할을 확인해보세요.');
  return <div className="top-navigation-doc top-navigation-doc-stack">
    <p className="top-navigation-doc-intro">홈·준비 현황 같은 최상위 화면은 Root, 웨딩홀 상세·노트 작성 같은 다음 단계는 Standard를 사용해요. Root는 시작 정렬, Standard는 가운데 정렬이 기본이에요. 화면 구조에 따라 titleAlign으로 조정할 수 있어요.</p>
    <Preview title="Root & Standard" caption="홈 · 상세 · 작성 흐름에 맞춰 구성해요">
      <div className="top-navigation-doc-bars">
        <div><h3 className="top-navigation-doc-example-label">Root · 브랜드와 준비 현황</h3><TopNavigation variant="root" title="우리의 결혼 준비" subtitle="하나씩 함께 준비해요" headingLevel={2} sticky={false} actions={<TopNavigation.IconButton icon={<Bell />} aria-label="준비 알림" onClick={() => setFeedback('준비 알림을 선택했어요.')} />} /></div>
        <div><h3 className="top-navigation-doc-example-label">Standard · 한 단계 이전으로</h3><TopNavigation title="웨딩홀 상세" headingLevel={2} sticky={false} leading={<TopNavigation.BackButton onClick={() => setFeedback('웨딩홀 목록으로 돌아가요.')} />} /></div>
        <div><h3 className="top-navigation-doc-example-label">Standard · 작성 흐름 종료</h3><TopNavigation title="노트 작성" headingLevel={2} sticky={false} leading={<TopNavigation.CloseButton onClick={() => setFeedback('노트 작성 흐름을 닫아요.')} />} actions={<TopNavigation.TextButton onClick={() => setFeedback('노트를 저장해요.')}>저장</TopNavigation.TextButton>} /></div>
        <p className="top-navigation-doc-feedback" role="status">{feedback}</p>
      </div>
    </Preview>
    <div className="top-navigation-doc-table-wrap" tabIndex={0} role="region" aria-label="뒤로가기와 닫기 비교"><table className="top-navigation-doc-table"><thead><tr><th scope="col">버튼</th><th scope="col">목적</th><th scope="col">Bibbidi 예시</th></tr></thead><tbody><tr><th scope="row">BackButton</th><td>직전 화면 또는 상위 화면으로 이동</td><td>웨딩홀 상세 → 목록</td></tr><tr><th scope="row">CloseButton</th><td>현재 레이어·독립 흐름 종료</td><td>노트 작성 → 진입 화면</td></tr></tbody></table></div>
    <p className="top-navigation-doc-note">버튼은 onClick으로 요청을 전달해요. 라우팅과 입력 보존·종료 정책은 화면에서 정의하세요. 외부 링크로 상세에 바로 진입할 수 있다면 뒤로가기의 대체 경로도 함께 정해요.</p>
  </div>;
}

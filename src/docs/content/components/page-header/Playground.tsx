import { useState } from 'react';
import { ChevronRight, Plus } from 'lucide-react';
import { Button } from '../../../../components/button';
import { PageHeader } from '../../../../components/page-header';
import { Preview } from '../../../components/Preview';

export function Playground() {
  const [narrow, setNarrow] = useState(false);
  const [longTitle, setLongTitle] = useState(false);
  const [feedback, setFeedback] = useState('');
  return <div className="page-header-doc">
    <div className="page-header-doc-controls">
      <label><input type="checkbox" checked={narrow} onChange={(event) => setNarrow(event.target.checked)} />좁은 영역</label>
      <label><input type="checkbox" checked={longTitle} onChange={(event) => setLongTitle(event.target.checked)} />긴 제목</label>
    </div>
    <Preview title="Page Header" caption="부모 영역의 너비에 따라 제목과 액션을 배치해요.">
      <div className="page-header-doc-example" data-narrow={narrow || undefined}>
        <PageHeader
          headingLevel={3}
          title={longTitle ? '두 사람이 함께 준비하는 결혼식에 필요한 모든 할 일과 일정' : '예식장'}
          description="전체 12개 · 완료 4개"
          navigation={<nav aria-label="미리보기 현재 위치"><ol className="page-header-doc-breadcrumb"><li>체크리스트</li><li><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">예식장</span></li></ol></nav>}
          actions={<Button size="large" onClick={() => setFeedback('할 일 추가를 선택했어요.')}><Plus size={20} aria-hidden="true" />할 일 추가</Button>}
        />
      </div>
    </Preview>
    <p className="page-header-doc-feedback" role="status">{feedback}</p>
    <Preview title="제목과 설명" caption="액션과 경로가 없는 페이지에도 같은 제목 규격을 사용해요.">
      <div className="page-header-doc-example">
        <PageHeader headingLevel={3} title="우리 결혼 준비, 한 단계씩" description="카테고리별 할 일을 확인하고, 나에게 필요한 준비를 모아보세요." />
      </div>
    </Preview>
  </div>;
}

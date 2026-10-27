import { useState } from 'react';
import { Plus } from 'lucide-react';
import { ListFooter } from '../../../../components/list-footer';
import { ListRow } from '../../../../components/list-row';
import { Preview } from '../../../components/Preview';

export function Appearance() {
  const [feedback, setFeedback] = useState('');
  return <div className="list-footer-doc">
    <p>구분선은 마지막 행과 보조 동작 사이의 경계를 표시해요. full은 전체 너비, indented는 양쪽 콘텐츠 여백에 맞춰 선을 표시하고, none은 선을 생략해요. List Row의 구분선과 같은 색상을 사용해요.</p>
    <Preview title="상단 구분선" caption="버튼의 전체 너비가 클릭 영역이에요. 눌러서 반응을 확인해 보세요.">
      <div className="list-footer-doc-variants">
        {(['full', 'indented', 'none'] as const).map((border) => <div key={border} className="list-footer-doc-variant">
          <span className="list-footer-doc-label">{border}</span>
          <div className="list-footer-doc-surface">
            <ListRow border="none" contents={<ListRow.Texts top="웨딩홀 방문" bottom="10월 30일 · 오후 2시" />} />
            <ListFooter border={border} icon={<Plus />} aria-label={`${border} 예시 일정 더 보기`}
              onClick={() => setFeedback(`${border} 구분선 예시의 더 보기를 선택했어요.`)}>일정 더 보기</ListFooter>
          </div>
        </div>)}
      </div>
    </Preview>
    <p className="list-footer-doc-feedback" role="status">{feedback}</p>
    <p>List Header·List Row와 horizontalPadding을 맞춰요. medium과 small은 기존 목록과 같은 여백을 사용하고, Panel·BottomSheet 등 부모가 본문 여백을 제공하면 세 컴포넌트 모두 none으로 지정해요. indented의 선도 이 여백을 따라가요.</p>
    <pre className="list-footer-doc-code"><code>{`// 부모가 좌우 여백을 제공하는 목록
<ListHeader title="준비 일정" horizontalPadding="none" />
<ul>{/* 각 ListRow도 horizontalPadding="none" */}</ul>
<ListFooter horizontalPadding="none" border="indented"
  onClick={loadMore} aria-label="준비 일정 더 불러오기">
  일정 더 보기
</ListFooter>`}</code></pre>
    <p>텍스트는 t6-medium과 중립 보조 색상을 사용해요. 누르면 브랜드의 약한 배경색으로 반응하며, 그림자나 금색 글자로 주요 저장 버튼과 경쟁하지 않아요.</p>
  </div>;
}

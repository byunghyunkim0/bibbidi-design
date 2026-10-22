import { useState } from 'react';
import { CalendarDays, MapPin } from 'lucide-react';
import { GridList } from '../../../../components/grid-list';

export function Interaction() {
  const [count, setCount] = useState(0);

  return (
    <div className="grid-list-doc">
      <p className="grid-list-doc-intro">항목을 누르는 동안 배경과 크기가 바뀌고, 손을 떼면 원래 모습으로 돌아와요. 키보드는 Tab으로 항목 사이를 이동하고 Enter 또는 Space로 실행해요. 모션 줄이기 설정에서는 크기 변화 없이 배경으로 피드백을 전달해요.</p>
      <GridList column={2} aria-label="동작과 비활성화 예제">
        <GridList.Item image={<CalendarDays size={24} />} onClick={() => setCount((value) => value + 1)}>일정 확인하기</GridList.Item>
        <GridList.Item image={<MapPin size={24} />} disabled>웨딩홀 둘러보기</GridList.Item>
      </GridList>
      <p className="grid-list-doc-feedback" role="status">일정 확인 실행 횟수: {count}</p>
      <pre className="grid-list-doc-code"><code>{`<GridList.Item image={<MapPin size={24} />} disabled>
  웨딩홀 둘러보기
</GridList.Item>`}</code></pre>
      <p className="grid-list-doc-note">disabled 항목은 초점과 실행을 막아요. aria-disabled="true"는 탭 순서를 유지하면서 실행을 막으므로, 초점을 남겨야 하는 경우에 사용하세요. 항목 안에 다른 버튼이나 링크를 넣지 마세요.</p>
    </div>
  );
}

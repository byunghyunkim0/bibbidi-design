import { useState } from 'react';
import { SegmentedControl } from '../../../../components/segmented-control';

export function State() {
  const [value, setValue] = useState('bride');

  return (
    <div className="segmented-doc segmented-doc-stack">
      <div>
        <h3 className="segmented-doc-label">외부 상태 · value와 onChange</h3>
        <p className="segmented-doc-intro">선택값을 필터나 다른 UI와 연결할 때 사용해요. onChange에서 받은 문자열로 상태를 갱신하세요.</p>
        <SegmentedControl value={value} onChange={setValue} aria-label="외부 상태 예제">
          <SegmentedControl.Item value="bride">신부 측</SegmentedControl.Item>
          <SegmentedControl.Item value="groom">신랑 측</SegmentedControl.Item>
        </SegmentedControl>
        <p className="segmented-doc-selection">현재 값 <code>{value}</code></p>
        <pre className="segmented-doc-code"><code>{`const [value, setValue] = useState('bride');

<SegmentedControl value={value} onChange={setValue} aria-label="하객 구분">
  <SegmentedControl.Item value="bride">신부 측</SegmentedControl.Item>
  <SegmentedControl.Item value="groom">신랑 측</SegmentedControl.Item>
</SegmentedControl>`}</code></pre>
      </div>
      <div>
        <h3 className="segmented-doc-label">내부 상태 · defaultValue</h3>
        <p className="segmented-doc-intro">초기 선택만 지정하면 이후 선택은 컴포넌트가 관리해요. defaultValue는 처음 렌더링할 때만 적용돼요.</p>
        <SegmentedControl defaultValue="month" aria-label="내부 상태 예제">
          <SegmentedControl.Item value="month">월별</SegmentedControl.Item>
          <SegmentedControl.Item value="week">주별</SegmentedControl.Item>
        </SegmentedControl>
        <pre className="segmented-doc-code"><code>{`<SegmentedControl defaultValue="month" aria-label="일정 보기">
  <SegmentedControl.Item value="month">월별</SegmentedControl.Item>
  <SegmentedControl.Item value="week">주별</SegmentedControl.Item>
</SegmentedControl>`}</code></pre>
      </div>
      <div>
        <h3 className="segmented-doc-label">항목 비활성화 · disabled</h3>
        <p className="segmented-doc-intro">선택할 수 없는 옵션은 클릭과 키보드 이동에서 제외해요. 그룹 전체를 비활성화할 때는 SegmentedControl에 disabled를 지정하세요.</p>
        <SegmentedControl defaultValue="available" aria-label="항목 비활성화 예제">
          <SegmentedControl.Item value="available">예약 가능</SegmentedControl.Item>
          <SegmentedControl.Item value="closed" disabled>예약 마감</SegmentedControl.Item>
          <SegmentedControl.Item value="confirmed">예약 확정</SegmentedControl.Item>
        </SegmentedControl>
        <pre className="segmented-doc-code"><code>{`<SegmentedControl.Item value="closed" disabled>예약 마감</SegmentedControl.Item>`}</code></pre>
      </div>
    </div>
  );
}

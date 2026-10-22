import { Badge } from '../../../../components/badge';

export function Usage() {
  return (
    <div className="badge-doc">
      <p className="badge-doc-intro">배지는 설명하는 항목 가까이에 배치해요. 한 항목에 여러 배지를 붙이기보다 지금 알아야 할 상태를 먼저 보여주세요.</p>
      <div className="badge-doc-example-list">
        <div className="badge-doc-example-row"><div><strong>웨딩홀 투어</strong><p>마음에 드는 공간을 비교해 보세요.</p></div><Badge>추천</Badge></div>
        <div className="badge-doc-example-row"><div><strong>스튜디오 예약</strong><p>예약 일정이 확정됐어요.</p></div><Badge color="positive">완료</Badge></div>
        <div className="badge-doc-example-row"><div><strong>청첩장 주문</strong><p>주문 정보를 다시 확인해 주세요.</p></div><Badge color="warning">확인 필요</Badge></div>
      </div>
      <pre className="badge-doc-code"><code>{`<Badge>추천</Badge>\n<Badge color="positive">완료</Badge>\n<Badge color="warning">확인 필요</Badge>`}</code></pre>
    </div>
  );
}

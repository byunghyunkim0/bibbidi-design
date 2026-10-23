import { PlacementExample } from './examples/PlacementExample';
export function Placement() {
  return <div className="toast-doc">
    <p className="toast-doc-intro">position으로 상단과 하단을 선택해요. 기본은 하단이며, topOffset과 bottomOffset으로 고정 헤더나 하단 CTA를 피할 수 있어요. 기기의 안전 영역 여백은 각 오프셋에 자동으로 더해요.</p>
    <div className="toast-doc-example"><h3 className="toast-doc-label">화면 기준 위치</h3><PlacementExample /></div>
    <pre className="toast-doc-code"><code>{`<Toast open={open} position="top" topOffset={80}
  text="새로운 상담 안내가 있어요" onClose={close} />

// 하단 고정 버튼 높이와 간격에 맞춰 직접 지정해요.
<Toast open={open} position="bottom" bottomOffset={100}
  text="관심 목록에 저장했어요" onClose={close} />`}</code></pre>
    <p className="toast-doc-note">포털 기본 대상은 document.body예요. 다른 컨테이너는 portalContainer로 지정할 수 있어요. 하단 CTA 높이는 자동 측정하지 않으며 TDS의 higherThanCTA 대신 bottomOffset을 사용해요. Dialog 같은 모달의 최상위 레이어 위에는 일반 토스트가 표시되지 않으므로 모달 내부 결과는 그 모달에서 안내하세요.</p>
  </div>;
}

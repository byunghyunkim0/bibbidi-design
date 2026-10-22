import { Switch } from '../../../../components/switch';

export function TouchEffect() {
  return (
    <div className="switch-doc">
      <p className="switch-doc-intro">누르는 동안 손잡이가 넓어지고, 켜진 트랙의 색상이 진해져요. hasTouchEffect를 false로 설정하면 누름 효과를 생략해요. 상태 전환 애니메이션은 유지하고, 시스템의 모션 줄이기 설정에서는 모든 이동 애니메이션을 생략해요.</p>
      <div className="switch-doc-state-grid">
        <label className="switch-doc-row"><span>터치 효과 사용</span><Switch defaultChecked /></label>
        <label className="switch-doc-row"><span>터치 효과 없음</span><Switch defaultChecked hasTouchEffect={false} /></label>
      </div>
      <pre className="switch-doc-code"><code>{`<Switch defaultChecked hasTouchEffect={false} aria-label="일정 알림" />`}</code></pre>
    </div>
  );
}

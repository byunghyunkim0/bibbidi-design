import { useState } from 'react';
import { Switch } from '../../../../components/switch';
import { Button } from '../../../../components/button';

export function State() {
  const [checked, setChecked] = useState(true);

  return (
    <div className="switch-doc switch-doc-stack">
      <div>
        <h3 className="switch-doc-label">외부 상태 · checked와 onChange</h3>
        <p className="switch-doc-intro">다른 화면이나 저장할 설정과 연결할 때 사용해요. onChange의 두 번째 인자로 받은 boolean 값으로 상태를 갱신하세요.</p>
        <label className="switch-doc-row"><span>준비 일정 알림</span><Switch checked={checked} onChange={(_, next) => setChecked(next)} /></label>
        <pre className="switch-doc-code"><code>{`const [checked, setChecked] = useState(true);

<label>
  준비 일정 알림
  <Switch checked={checked} onChange={(_, next) => setChecked(next)} />
</label>`}</code></pre>
      </div>
      <div>
        <h3 className="switch-doc-label">내부 상태 · defaultChecked</h3>
        <p className="switch-doc-intro">초깃값만 지정하면 이후 상태는 input이 관리해요. name과 value를 지정하면 켜진 항목만 폼 데이터에 포함돼요. 초기화 버튼으로 초깃값을 복원할 수 있어요.</p>
        <form className="switch-doc-form">
          <label className="switch-doc-row"><span>주간 요약 받기</span><Switch name="weeklyDigest" value="enabled" defaultChecked /></label>
          <Button type="reset" size="small" color="dark" variant="weak">초기화</Button>
        </form>
        <pre className="switch-doc-code"><code>{`<Switch name="weeklyDigest" value="enabled" defaultChecked aria-label="주간 요약 받기" />`}</code></pre>
      </div>
      <div>
        <h3 className="switch-doc-label">비활성화 · disabled</h3>
        <p className="switch-doc-intro">변경할 수 없는 설정에 사용해요. 현재 상태는 유지하고 클릭과 키보드 입력을 막아요. 비활성화한 input은 폼 데이터에서 제외돼요.</p>
        <div className="switch-doc-state-grid">
          <label className="switch-doc-row"><span>켜짐 · 비활성화</span><Switch defaultChecked disabled /></label>
          <label className="switch-doc-row"><span>꺼짐 · 비활성화</span><Switch disabled /></label>
        </div>
        <pre className="switch-doc-code"><code>{`<Switch checked={true} disabled aria-label="일정 알림" />
<Switch checked={false} disabled aria-label="마케팅 알림" />`}</code></pre>
      </div>
    </div>
  );
}

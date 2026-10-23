import { useId, useRef, useState } from 'react';
import { Popover } from '../../../../components/popover';
import { Button } from '../../../../components/button';

export function Composition() {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState('웨딩홀 방문');
  const [saved, setSaved] = useState('웨딩홀 방문');
  return <div className="popover-doc popover-doc-stack">
    <p className="popover-doc-intro">트리거와 패널을 연결해요. 패널에는 필수 제목과 닫기 버튼, 선택적인 설명·본문·하단 동작이 있어요. 보충 설명만 있다면 title과 description만으로 사용할 수 있어요.</p>
    <div className="popover-doc-anatomy">
      <div><code>trigger</code><span>패널을 열고 닫는 버튼</span></div>
      <div><code>title · 닫기</code><span>패널의 목적과 닫는 방법</span></div>
      <div><code>description</code><span>제목을 보충하는 짧은 설명</span></div>
      <div><code>children</code><span>추가 정보 또는 간단한 입력</span></div>
      <div><code>footer</code><span>확인·취소 등 마무리 동작</span></div>
    </div>
    <div className="popover-doc-comparison">
      <div className="popover-doc-example"><h3 className="popover-doc-label">설명만 제공하기</h3><Popover title="방문 예약 안내" description="방문할 날짜와 시간을 선택한 뒤, 담당자의 예약 확정을 확인해 주세요."
        trigger={<Button size="medium" variant="weak" color="dark">방문 예약 안내</Button>} /></div>
      <div className="popover-doc-example"><h3 className="popover-doc-label">간단한 입력과 하단 동작</h3><Popover title="일정 이름 수정" description="목록에서 구분하기 쉬운 이름으로 적어주세요." initialFocusRef={inputRef}
        trigger={<Button size="medium" variant="weak" color="dark">일정 이름 수정</Button>}
        footer={<><Popover.Close size="small" variant="weak" color="dark" onClick={() => setName(saved)}>취소</Popover.Close><Popover.Close size="small" disabled={!name.trim()} onClick={() => setSaved(name.trim())}>저장</Popover.Close></>}>
        <label className="popover-doc-field" htmlFor={inputId}>일정 이름<input id={inputId} ref={inputRef} value={name} onChange={(event) => setName(event.target.value)} /></label>
      </Popover><p className="popover-doc-note" role="status">저장한 이름: {saved}</p></div>
    </div>
    <pre className="popover-doc-code"><code>{`const inputRef = useRef<HTMLInputElement>(null);

<Popover title="일정 이름 수정" initialFocusRef={inputRef}
  trigger={<Button>일정 이름 수정</Button>}
  footer={<Popover.Close onClick={saveName}>저장</Popover.Close>}>
  <label>일정 이름<input ref={inputRef} value={name}
    onChange={(event) => setName(event.target.value)} /></label>
</Popover>`}</code></pre>
    <p className="popover-doc-note">Popover.Close는 Button의 크기·색상·변형 속성을 지원해요. onClick 이후 패널을 닫으며, event.preventDefault()를 호출하면 닫힘을 막을 수 있어요. 바깥 클릭과 Escape는 자동 저장·취소를 실행하지 않으므로 입력값 처리 정책은 사용 화면에서 정하세요.</p>
  </div>;
}

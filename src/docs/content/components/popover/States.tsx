import { useState } from 'react';
import { Popover } from '../../../../components/popover';
import { Button } from '../../../../components/button';

export function States() {
  const [open, setOpen] = useState(false);
  const [disabled, setDisabled] = useState(false);
  return <div className="popover-doc popover-doc-stack">
    <p className="popover-doc-intro">기본은 닫힌 상태로 시작해요. 트리거를 누르면 열리고, 다시 누르거나 닫기 버튼·바깥 클릭·Escape로 닫을 수 있어요. 다른 독립적인 Popover를 열면 앞의 패널은 닫혀요.</p>
    <div className="popover-doc-state-example">
      <Popover title="준비 일정 안내" description="방문 일정과 촬영 일정을 함께 확인해요." open={open} onOpenChange={setOpen} disabled={disabled}
        trigger={<Button size="medium">제어형 Popover</Button>}
        footer={<Popover.Close size="small">확인했어요</Popover.Close>} />
      <label className="popover-doc-check"><input type="checkbox" checked={disabled} onChange={(event) => { setDisabled(event.target.checked); setOpen(false); }} />트리거 비활성화</label>
      <p className="popover-doc-note" role="status">현재 상태: {disabled ? '비활성' : open ? '열림' : '닫힘'}</p>
    </div>
    <pre className="popover-doc-code"><code>{`const [open, setOpen] = useState(false);

<Popover title="준비 일정 안내"
  open={open} onOpenChange={setOpen}
  trigger={<Button>제어형 Popover</Button>}
  footer={<Popover.Close size="small">확인했어요</Popover.Close>}
>
  <p>방문 일정과 촬영 일정을 함께 확인해요.</p>
</Popover>`}</code></pre>
    <ul className="popover-doc-guidelines">
      <li><strong>상태 관리 방식을 하나 선택해요.</strong><p>open을 생략하면 내부에서 관리하고 defaultOpen으로 초기 상태를 정해요. open을 전달하면 onOpenChange에서 부모 상태를 갱신하세요. 비활성 상태에서는 open이 true여도 패널을 표시하지 않아요.</p></li>
      <li><strong>초점을 가두지 않아요.</strong><p>열면 패널로 초점을 옮겨 제목과 설명을 전달해요. initialFocusRef를 지정하면 패널 안의 입력 요소로 이동해요. Tab·Shift+Tab은 문서 순서대로 움직이고 트리거와 패널 밖으로 나가면 닫혀요.</p></li>
      <li><strong>닫는 방법에 맞춰 초점을 이어가요.</strong><p>닫기 버튼·Escape·Popover.Close로 닫으면 트리거로 돌아가요. 다른 컨트롤을 눌러 닫으면 그 컨트롤의 초점을 유지해요. 패널을 숨겨도 내부 컴포넌트는 마운트된 상태라 입력값이 유지돼요.</p></li>
    </ul>
  </div>;
}

import { useState } from 'react';
import { AlertDialog } from '../../../../../components/dialog';
import { Button } from '../../../../../components/button';

export function PortalExample() {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState('닫힘');
  return <><div ref={setContainer} className="dialog-doc-portal-host"><span>포털 대상 · 이 영역의 DOM 아래에 마운트해요.</span></div>
    <Button size="medium" variant="weak" color="dark" onClick={() => { setPhase('열리는 중'); setOpen(true); }}>지정한 컨테이너에서 열기</Button>
    <p className="dialog-doc-result" role="status">애니메이션 상태: {phase}</p>
    <AlertDialog open={open} onClose={() => setOpen(false)} portalContainer={container}
      onEntered={() => setPhase('열림 완료')} onExited={() => setPhase('닫힘 완료')}
      title={<AlertDialog.Title>렌더링 위치를 바꿨어요</AlertDialog.Title>}
      description={<AlertDialog.Description>DOM은 지정한 컨테이너 안에 있지만, 모달은 화면 중앙의 최상위 레이어에 표시돼요.</AlertDialog.Description>}
      alertButton={<AlertDialog.AlertButton onClick={() => setOpen(false)}>확인</AlertDialog.AlertButton>} />
  </>;
}

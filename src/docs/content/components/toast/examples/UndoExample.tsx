import { useState } from 'react';
import { Toast } from '../../../../../components/toast';
import { Button } from '../../../../../components/button';
export function UndoExample() {
  const [saved, setSaved] = useState(false);
  const [open, setOpen] = useState(false);
  const [sequence, setSequence] = useState(0);
  return <div className="toast-doc-undo"><div><h3>두 사람이 고른 공간</h3><p>하늘 정원 웨딩홀</p><span className="toast-doc-saved">{saved ? '관심 목록에 저장됨' : '아직 저장하지 않음'}</span></div>
    <Button size="medium" disabled={saved} onClick={() => { setSaved(true); setSequence((value) => value + 1); setOpen(true); }}>관심 목록에 저장</Button>
    <Toast key={sequence} open={open} position="bottom" text="관심 목록에 저장했어요" leftAddon={<Toast.Icon />} dismissible duration={8000}
      button={<Toast.Button onClick={() => { setSaved(false); setOpen(false); }}>저장 되돌리기</Toast.Button>}
      onClose={() => setOpen(false)} />
  </div>;
}

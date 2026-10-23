import { useState } from 'react';
import { AlertDialog, ConfirmDialog } from '../../../../../components/dialog';
import { Button } from '../../../../../components/button';

export function AlertExample() {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  return <><Button size="medium" onClick={() => setOpen(true)}>접수 알림 열기</Button><p className="dialog-doc-result" role="status">{done ? '안내를 확인했어요.' : '접수 결과를 알리는 단일 버튼 예제예요.'}</p>
    <AlertDialog open={open} onClose={() => setOpen(false)} title={<AlertDialog.Title>{'두 분의 이야기를\n잘 전달했어요'}</AlertDialog.Title>}
      description={<AlertDialog.Description>남겨주신 내용을 바탕으로 상담을 준비할게요.</AlertDialog.Description>}
      alertButton={<AlertDialog.AlertButton onClick={() => { setDone(true); setOpen(false); }}>확인했어요</AlertDialog.AlertButton>} />
  </>;
}
export function ConfirmExample() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('아직 선택하지 않았어요.');
  const cancel = () => { setOpen(false); setResult('예약을 유지했어요.'); };
  return <><Button size="medium" variant="weak" color="danger" onClick={() => setOpen(true)}>예약 취소 확인 열기</Button><p className="dialog-doc-result" role="status">{result}</p>
    <ConfirmDialog open={open} onClose={cancel} closeOnDimmerClick={false} title={<ConfirmDialog.Title>상담 예약을 취소할까요?</ConfirmDialog.Title>}
      description={<ConfirmDialog.Description>취소하면 예약한 시간을 다시 선택해야 해요. 이 예제는 실제 예약을 변경하지 않아요.</ConfirmDialog.Description>}
      cancelButton={<ConfirmDialog.CancelButton onClick={cancel}>예약 유지</ConfirmDialog.CancelButton>}
      confirmButton={<ConfirmDialog.ConfirmButton color="danger" onClick={() => { setOpen(false); setResult('예약 취소를 선택했어요. 실제 예약은 변경하지 않아요.'); }}>예약 취소</ConfirmDialog.ConfirmButton>} />
  </>;
}

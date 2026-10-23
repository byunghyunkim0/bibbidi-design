import { useState } from 'react';
import { AlertDialog, ConfirmDialog } from '../../../../components/dialog';
import { Button } from '../../../../components/button';
import { Preview } from '../../../components/Preview';

export function Playground() {
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState('alert');
  const [description, setDescription] = useState(true);
  const [dimmer, setDimmer] = useState(true);
  const [escape, setEscape] = useState(true);
  const [result, setResult] = useState('');
  const close = () => { setOpen(false); setResult('실행 없이 닫았어요.'); };
  const confirm = () => { setOpen(false); setResult(kind === 'alert' ? '상담 안내를 확인했어요.' : '상담 일정 변경을 선택했어요.'); };
  return <div className="dialog-doc">
    <Preview title="Dialog" caption="버튼을 눌러 실제 모달을 열어보세요">
      <div className="dialog-doc-preview"><span>OUR WEDDING</span><h3>중요한 순간에는 한 번 더</h3><p>필요한 내용을 확인하고 다음 준비를 이어가요.</p><Button onClick={() => setOpen(true)}>Dialog 열기</Button><p className="dialog-doc-result" role="status">{result || '알림 또는 확인 유형을 골라보세요.'}</p></div>
    </Preview>
    <div className="dialog-doc-controls">
      <label>유형<select aria-label="Dialog 유형" value={kind} onChange={(event) => setKind(event.target.value)}><option value="alert">AlertDialog · 단일 확인</option><option value="confirm">ConfirmDialog · 취소와 확인</option></select></label>
      <label className="dialog-doc-check"><input type="checkbox" checked={description} onChange={(event) => setDescription(event.target.checked)} />설명 표시</label>
      <label className="dialog-doc-check"><input type="checkbox" checked={dimmer} onChange={(event) => setDimmer(event.target.checked)} />배경 클릭으로 닫기</label>
      <label className="dialog-doc-check"><input type="checkbox" checked={escape} onChange={(event) => setEscape(event.target.checked)} />Escape로 닫기</label>
    </div>
    {kind === 'alert' ? <AlertDialog open={open} onClose={close} closeOnDimmerClick={dimmer} closeOnEscape={escape}
      title={<AlertDialog.Title>상담 요청을 받았어요</AlertDialog.Title>}
      description={description ? <AlertDialog.Description>담당자가 내용을 확인한 뒤 연락드릴게요.</AlertDialog.Description> : undefined}
      alertButton={<AlertDialog.AlertButton onClick={confirm}>확인</AlertDialog.AlertButton>} />
      : <ConfirmDialog open={open} onClose={close} closeOnDimmerClick={dimmer} closeOnEscape={escape}
        title={<ConfirmDialog.Title>상담 일정을 변경할까요?</ConfirmDialog.Title>}
        description={description ? <ConfirmDialog.Description>기존 일정을 취소하고 새로운 날짜를 선택해요.</ConfirmDialog.Description> : undefined}
        cancelButton={<ConfirmDialog.CancelButton onClick={close}>유지하기</ConfirmDialog.CancelButton>}
        confirmButton={<ConfirmDialog.ConfirmButton onClick={confirm}>변경하기</ConfirmDialog.ConfirmButton>} />}
    <pre className="dialog-doc-code"><code>{kind === 'alert' ? `<AlertDialog open={open} onClose={() => setOpen(false)}
  title={<AlertDialog.Title>상담 요청을 받았어요</AlertDialog.Title>}${description ? '\n  description={<AlertDialog.Description>담당자가 연락드릴게요.</AlertDialog.Description>}' : ''}
  alertButton={<AlertDialog.AlertButton onClick={() => setOpen(false)}>확인</AlertDialog.AlertButton>}
  closeOnDimmerClick={${dimmer}} closeOnEscape={${escape}}
/>` : `<ConfirmDialog open={open} onClose={() => setOpen(false)}
  title={<ConfirmDialog.Title>상담 일정을 변경할까요?</ConfirmDialog.Title>}${description ? '\n  description={<ConfirmDialog.Description>새로운 날짜를 선택해요.</ConfirmDialog.Description>}' : ''}
  cancelButton={<ConfirmDialog.CancelButton onClick={() => setOpen(false)}>유지하기</ConfirmDialog.CancelButton>}
  confirmButton={<ConfirmDialog.ConfirmButton onClick={changeSchedule}>변경하기</ConfirmDialog.ConfirmButton>}
  closeOnDimmerClick={${dimmer}} closeOnEscape={${escape}}
/>`}</code></pre>
  </div>;
}

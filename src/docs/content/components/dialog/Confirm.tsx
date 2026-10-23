import { ConfirmExample } from './examples/BasicExamples';
export function Confirm() {
  return <div className="dialog-doc">
    <p className="dialog-doc-intro">cancelButton은 현재 상태를 유지하는 선택, confirmButton은 작업을 실행하는 선택이에요. 버튼에 결과를 구체적으로 적고 각 핸들러에서 상태를 갱신해요. 닫기 요청 자체는 실행으로 취급하지 않아요.</p>
    <div className="dialog-doc-example"><h3 className="dialog-doc-label">중요한 변경을 한 번 더 확인해요</h3><ConfirmExample /></div>
    <pre className="dialog-doc-code"><code>{`const cancel = () => setOpen(false);
const confirm = () => {
  // 실제 작업은 이 핸들러에서 실행해요.
  setOpen(false);
};

<ConfirmDialog open={open} onClose={cancel}
  title={<ConfirmDialog.Title>상담 예약을 취소할까요?</ConfirmDialog.Title>}
  description={<ConfirmDialog.Description>예약한 시간을 다시 선택해야 해요.</ConfirmDialog.Description>}
  closeOnDimmerClick={false}
  cancelButton={<ConfirmDialog.CancelButton onClick={cancel}>예약 유지</ConfirmDialog.CancelButton>}
  confirmButton={<ConfirmDialog.ConfirmButton color="danger" onClick={confirm}>예약 취소</ConfirmDialog.ConfirmButton>}
/>`}</code></pre>
    <p className="dialog-doc-note">기본 초점은 먼저 배치된 취소 버튼에 있어요. 비동기 작업 중에는 확인 버튼의 loading과 취소 버튼의 disabled, closeOnDimmerClick·closeOnEscape를 함께 관리하고, 실패 시 열린 상태에서 오류를 안내하세요.</p>
  </div>;
}

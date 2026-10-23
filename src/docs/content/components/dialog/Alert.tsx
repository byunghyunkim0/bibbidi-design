import { AlertExample } from './examples/BasicExamples';
export function Alert() {
  return <div className="dialog-doc">
    <p className="dialog-doc-intro">alertButton에 확인 액션을 넣어요. 버튼을 눌렀을 때 open을 false로 바꾸고, 배경이나 Escape의 닫기 요청은 onClose에서 처리해요.</p>
    <div className="dialog-doc-example"><h3 className="dialog-doc-label">처리 결과를 확인해요</h3><AlertExample /></div>
    <pre className="dialog-doc-code"><code>{`const [open, setOpen] = useState(false);

<AlertDialog open={open} onClose={() => setOpen(false)}
  title={<AlertDialog.Title>상담 요청을 받았어요</AlertDialog.Title>}
  description={<AlertDialog.Description>담당자가 확인 후 연락드릴게요.</AlertDialog.Description>}
  alertButton={
    <AlertDialog.AlertButton onClick={() => setOpen(false)}>확인</AlertDialog.AlertButton>
  }
/>`}</code></pre>
    <p className="dialog-doc-note">설명이 필요 없으면 description을 생략해요. AlertDialog는 role="alertdialog"로 제목과 설명을 전달하며, 열릴 때 확인 버튼에 초점을 옮겨요.</p>
  </div>;
}

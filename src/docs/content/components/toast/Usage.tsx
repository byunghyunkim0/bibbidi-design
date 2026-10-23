import { UndoExample } from './examples/UndoExample';
export function Usage() {
  return <div className="toast-doc">
    <p className="toast-doc-intro">실제 상태를 먼저 변경한 뒤 결과를 알려요. 되돌리기 버튼은 상태를 복원하고 open을 false로 바꿔요. 예제의 저장은 이 화면 안의 상태만 바꿔요.</p>
    <div className="toast-doc-example"><UndoExample /></div>
    <pre className="toast-doc-code"><code>{`const [saved, setSaved] = useState(false);
const [open, setOpen] = useState(false);

<Button onClick={() => { setSaved(true); setOpen(true); }}>저장</Button>
<Toast open={open} position="bottom" text="관심 목록에 저장했어요"
  duration={8000} dismissible onClose={() => setOpen(false)}
  button={<Toast.Button onClick={() => {
    setSaved(false);
    setOpen(false);
  }}>저장 되돌리기</Toast.Button>}
/>`}</code></pre>
    <p className="toast-doc-note">자동 큐나 여러 토스트의 쌓기 기능은 제공하지 않아요. 화면에서 한 개의 표시 상태를 관리하고 새 알림은 교체하거나 순서대로 표시하세요. 토스트가 사라져도 중요한 결과는 원래 화면의 상태에서 확인할 수 있어야 해요.</p>
  </div>;
}

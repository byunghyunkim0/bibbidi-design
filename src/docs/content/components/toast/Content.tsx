import { ContentExamples } from './examples/ContentExamples';
export function Content() {
  return <div className="toast-doc">
    <p className="toast-doc-intro">text에는 일어난 결과를 짧게 적어요. leftAddon은 장식용 아이콘을, button은 하단 토스트의 보조 액션을 받아요. 긴 문장은 줄을 나누고, 버튼이 들어갈 공간이 부족하면 다음 줄로 배치해요.</p>
    <div className="toast-doc-example"><h3 className="toast-doc-label">메시지와 아이콘</h3><ContentExamples /></div>
    <pre className="toast-doc-code"><code>{`<Toast open={open} position="bottom"
  text="상담 메모를 저장했어요"
  leftAddon={<Toast.Icon kind="success" />}
  onClose={() => setOpen(false)}
/>

<Toast open={open} position="bottom"
  text="관심 목록에 저장했어요"
  button={<Toast.Button onClick={undo}>되돌리기</Toast.Button>}
  onClose={() => setOpen(false)}
/>`}</code></pre>
    <p className="toast-doc-note">아이콘의 의미는 메시지에도 담아요. leftAddon에는 외부 SVG 등 ReactNode를 넣을 수 있어요. 내장 Icon은 success, warning, info를 제공하며 별도 Lottie 재생기는 제공하지 않아요. 상단 토스트에는 액션 버튼을 넣지 않아요.</p>
  </div>;
}

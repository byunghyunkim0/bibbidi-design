import { PortalExample } from './examples/PortalExample';
export function Behavior() {
  return <div className="dialog-doc dialog-doc-stack">
    <div><h3 className="dialog-doc-label">닫기 요청과 실제 상태</h3><p className="dialog-doc-intro">배경과 Escape는 onClose를 호출해 닫기를 요청해요. 이 콜백에서 open을 false로 갱신해야 닫혀요. 버튼 클릭은 각 버튼의 onClick에서 처리하고, onClose가 실행 액션을 대신하지 않아요.</p>
      <pre className="dialog-doc-code"><code>{`<ConfirmDialog open={open} onClose={() => setOpen(false)}
  closeOnDimmerClick={false}
  closeOnEscape={true}
  title={<ConfirmDialog.Title>변경 사항을 저장할까요?</ConfirmDialog.Title>}
  cancelButton={<ConfirmDialog.CancelButton onClick={close}>취소</ConfirmDialog.CancelButton>}
  confirmButton={<ConfirmDialog.ConfirmButton onClick={save}>저장</ConfirmDialog.ConfirmButton>}
/>`}</code></pre>
      <p className="dialog-doc-note">닫기가 제한된 배경 클릭이나 Escape에는 짧은 흔들림으로 응답해요. 모션 줄이기 설정에서는 흔들림과 전환 애니메이션을 생략해요. closeOnEscape는 브라우저 뒤로가기와 별개예요.</p>
    </div>
    <div className="dialog-doc-example"><h3 className="dialog-doc-label">Portal · 렌더링 위치와 전환 완료</h3><PortalExample /></div>
    <pre className="dialog-doc-code"><code>{`const [container, setContainer] = useState<HTMLDivElement | null>(null);

<div ref={setContainer} />
<AlertDialog open={open} onClose={close}
  portalContainer={container}
  onEntered={() => console.log('열림 완료')}
  onExited={() => console.log('닫힘 완료')}
  title={<AlertDialog.Title>상담 요청을 받았어요</AlertDialog.Title>}
  alertButton={<AlertDialog.AlertButton onClick={close}>확인</AlertDialog.AlertButton>}
/>`}</code></pre>
    <p className="dialog-doc-note">기본 포털 대상은 document.body예요. 위치를 바꿔도 네이티브 dialog의 최상위 레이어를 사용하므로 화면 중앙을 덮어요. onExited를 받으려면 닫기 애니메이션이 끝날 때까지 컴포넌트를 마운트해두세요. open=false로 닫은 뒤에도 자식 상태는 유지돼요.</p>
  </div>;
}

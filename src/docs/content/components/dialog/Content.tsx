import { ContentExamples } from './examples/ContentExamples';
export function Content() {
  return <div className="dialog-doc">
    <p className="dialog-doc-intro">긴 제목과 설명은 줄바꿈하고, 내용이 화면 높이를 넘으면 본문 영역만 스크롤해요. 하단 버튼은 계속 보이며, 두 버튼이 한 줄에 들어가지 않으면 세로로 배치해요. 단순한 알림은 설명 없이 사용할 수 있어요.</p>
    <div className="dialog-doc-example"><h3 className="dialog-doc-label">콘텐츠 길이에 따른 처리</h3><ContentExamples /></div>
    <pre className="dialog-doc-code"><code>{`<AlertDialog open={open} onClose={close}
  title={<AlertDialog.Title>{'첫 번째 줄\\n두 번째 줄'}</AlertDialog.Title>}
  description={<AlertDialog.Description>{longDescription}</AlertDialog.Description>}
  alertButton={<AlertDialog.AlertButton onClick={close}>확인</AlertDialog.AlertButton>}
/>`}</code></pre>
    <p className="dialog-doc-note">Title과 Description은 문자열의 줄바꿈을 유지해요. 버튼 문구는 자연스럽게 줄을 나누며, 취소 버튼 → 실행 버튼의 읽기 순서는 유지해요. 상세한 약관이나 복잡한 입력은 별도 화면이나 Bottom Sheet를 사용하세요.</p>
  </div>;
}

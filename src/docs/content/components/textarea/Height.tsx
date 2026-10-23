import { TextArea } from '../../../../components/text-area';
export function Height() {
  return <div className="textarea-doc">
    <p className="textarea-doc-intro">height를 지정하면 입력 영역이 정해진 높이를 유지하고, 넘치는 내용은 내부에서 스크롤해요. 생략하면 입력·삭제·줄바꿈에 따라 늘어나고 줄어들어요. 화면 폭이 바뀌어 줄이 다시 접힐 때도 높이를 계산해요.</p>
    <div className="textarea-doc-grid">
      <div className="textarea-doc-example"><h3 className="textarea-doc-label">Fixed · 고정 높이</h3><TextArea label="예식 메모" labelOption="sustain" height="200px" placeholder="긴 내용을 입력해도 높이가 유지돼요" help="내용이 넘치면 입력 영역 안에서 스크롤해요." /></div>
      <div className="textarea-doc-example"><h3 className="textarea-doc-label">Auto · 자동 높이</h3><TextArea label="상담 메모" labelOption="sustain" minHeight={100} placeholder="여러 줄을 입력하고 다시 지워보세요" help="최소 높이까지 줄어들고, 내용만큼 늘어나요." /></div>
    </div>
    <pre className="textarea-doc-code"><code>{`<TextArea label="예식 메모" height="200px" />
<TextArea label="상담 메모" minHeight={100} />`}</code></pre>
    <p className="textarea-doc-note">숫자는 px로, 문자열은 CSS 길이로 적용해요. 높이는 라벨과 도움말을 제외한 입력 영역의 테두리까지 포함해요. minHeight가 height보다 크면 최소 높이가 우선해요. rows는 minHeight를 지정하지 않았을 때 기본 최소 줄 수를 정해요. 높이는 드래그로 조절하지 않아요.</p>
  </div>;
}

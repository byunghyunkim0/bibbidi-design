import { TextArea } from '../../../../components/text-area';
export function States() {
  return <div className="textarea-doc">
    <p className="textarea-doc-intro">초점은 Ink 테두리로, 오류는 Critical 테두리와 도움말로 표현해요. hasError는 표시 상태이며, 유효성 검사와 제출 여부는 사용하는 화면에서 관리해요.</p>
    <div className="textarea-doc-grid">
      <TextArea label="기본" labelOption="sustain" placeholder="메모를 입력해주세요" help="필드를 눌러 초점 상태를 확인해보세요." />
      <TextArea label="입력됨" labelOption="sustain" defaultValue={'따뜻한 분위기의 예식을 원해요.\n야외 공간이 있으면 좋겠어요.'} />
      <TextArea label="오류" labelOption="sustain" defaultValue="문의" hasError help="궁금한 점을 열 글자 이상 적어주세요." />
      <TextArea label="비활성화 · 빈 값" labelOption="sustain" placeholder="입력할 수 없어요" disabled />
      <TextArea label="비활성화 · 입력값 있음" labelOption="sustain" defaultValue="상담이 완료된 요청이에요." disabled help="초점과 폼 제출에서 제외돼요." />
      <TextArea label="읽기 전용" labelOption="sustain" defaultValue={'예약한 상담 내용이에요.\n원하는 내용을 복사할 수 있어요.'} readOnly help="초점을 받거나 복사·제출할 수 있지만 수정할 수 없어요." />
    </div>
    <pre className="textarea-doc-code"><code>{`<TextArea label="요청 사항" hasError help="궁금한 점을 열 글자 이상 적어주세요." />
<TextArea label="완료된 요청" defaultValue="상담이 완료되었어요." disabled />
<TextArea label="예약 내용" defaultValue="예약한 상담 내용이에요." readOnly />`}</code></pre>
  </div>;
}

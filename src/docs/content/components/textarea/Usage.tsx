import { TextArea } from '../../../../components/text-area';
import { Button } from '../../../../components/button';
import { RequestForm } from './examples/RequestForm';
export function Usage() {
  return <div className="textarea-doc textarea-doc-stack">
    <p className="textarea-doc-intro">name을 지정하면 줄바꿈을 포함한 입력값을 폼으로 전달해요. 글자 수 표시는 화면에서 구성하고, maxLength는 네이티브 입력 제한에 맡겨요.</p>
    <div className="textarea-doc-example"><h3 className="textarea-doc-label">제어 입력 · 글자 수와 검증</h3><RequestForm /></div>
    <pre className="textarea-doc-code"><code>{`const [message, setMessage] = useState('');

<TextArea label="상담 문의" labelOption="sustain"
  name="message" value={message}
  onChange={(event) => setMessage(event.target.value)}
  required minLength={10} maxLength={200}
  help="10자 이상, 최대 200자까지 입력할 수 있어요."
/>
<p>{message.length} / 200자</p>`}</code></pre>
    <div className="textarea-doc-example"><h3 className="textarea-doc-label">비제어 입력 · 초기값으로 돌아가기</h3>
      <form className="textarea-doc-form"><TextArea label="기본 상담 메모" labelOption="sustain" defaultValue={'작은 규모의 예식을 생각하고 있어요.\n가능한 날짜를 알려주세요.'} name="memo" /><div className="textarea-doc-form-actions"><Button type="reset" size="medium" variant="weak" color="dark">초기 메모로 복원</Button></div></form>
    </div>
    <pre className="textarea-doc-code"><code>{`<form>
  <TextArea label="상담 메모" name="memo" defaultValue="가능한 날짜를 알려주세요." />
  <button type="reset">초기값 복원</button>
</form>

// value로 제어하면 form의 onReset에서 상태도 갱신해요.
<form onReset={() => setMessage('')}>...</form>`}</code></pre>
    <p className="textarea-doc-note">위 글자 수는 문자열의 length를 사용해 maxLength와 같은 UTF-16 단위로 계산해요. 이모지 등은 한 글자가 여러 단위일 수 있어요. 한글 조합 중 문자열을 직접 잘라내지 않아요. 예제의 검증은 앞뒤 공백을 제거한 길이를 기준으로 해요.</p>
  </div>;
}

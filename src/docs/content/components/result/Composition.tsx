import { Result } from '../../../../components/result';
import { Preview } from '../../../components/Preview';

export function Composition() {
  return <div className="result-doc">
    <p className="result-doc-intro">제목은 상태를 한 문장으로 전달해요. 설명에는 이유나 다음에 할 일을 적고, 필요한 시각 요소와 버튼만 더해요. 선택 요소를 생략하면 해당 영역의 여백도 사라져요.</p>
    <div className="result-doc-parts">
      <div><strong>01 · Figure</strong><p>상태 이해를 돕는 아이콘이나 이미지. 제목 위에 선택적으로 배치해요.</p></div>
      <div><strong>02 · Title</strong><p>필수 메시지. 무엇이 완료되었는지, 무엇을 할 수 없는지 구체적으로 적어요.</p></div>
      <div><strong>03 · Description</strong><p>제목을 보충하는 이유와 해결 방법. 제목과 같은 말을 반복하지 않아요.</p></div>
      <div><strong>04 · Button</strong><p>다시 시도하거나 다음 화면으로 이동하는 행동. 필요한 경우에만 추가해요.</p></div>
    </div>
    <Preview title="Text only" caption="시각 요소나 버튼 없이도 상태를 전달할 수 있어요">
      <div className="result-doc-example"><Result headingLevel={3} title="모든 준비 항목을 확인했어요" description="새로운 할 일이 생기면 체크리스트에 추가해 주세요." /></div>
    </Preview>
    <pre className="result-doc-code"><code>{`<Result
  title="모든 준비 항목을 확인했어요"
  description="새로운 할 일이 생기면 체크리스트에 추가해 주세요."
/>`}</code></pre>
    <p className="result-doc-note">콘텐츠는 가운데 정렬되고 부모 너비에 맞춰 줄바꿈해요. 문자열의 줄바꿈(\n)을 유지하며, 텍스트를 말줄임하거나 높이를 고정하지 않아요. 전체 화면의 높이와 세로 위치는 사용하는 화면에서 정해요.</p>
  </div>;
}

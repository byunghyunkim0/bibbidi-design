import { Accordion } from '../../../../components/accordion';
import { typographyToken } from '../../../lib/token-values';

export function Appearance() {
  const medium = typographyToken('--typography-t6-medium');
  const large = typographyToken('--typography-t5-medium');
  return <div className="accordion-doc accordion-doc-stack">
    <p className="accordion-doc-intro">기본 배치는 inline, 크기는 medium이에요. 제목은 Ink, 보충 설명은 neutral-muted를 사용하고 펼친 트리거는 연한 Gold 배경으로 표시해요. 크기는 화면 너비에 따라 자동으로 바뀌지 않아요.</p>
    <div className="accordion-doc-comparison">
      <div><h3 className="accordion-doc-label">inline · 이어진 목록</h3><Accordion headingLevel={4} aria-label="이어진 목록 예시">
        <Accordion.Item value="venue" title="공간 안내"><p>항목 아래 구분선으로 내용을 나눠요.</p></Accordion.Item>
        <Accordion.Item value="photo" title="촬영 안내"><p>같은 주제의 질문을 연속해서 보여줄 때 사용해요.</p></Accordion.Item>
      </Accordion><p className="accordion-doc-note">FAQ처럼 같은 성격의 정보를 묶을 때 사용해요.</p></div>
      <div><h3 className="accordion-doc-label">separated · 개별 박스</h3><Accordion headingLevel={4} variant="separated" aria-label="개별 박스 예시">
        <Accordion.Item value="venue" title="공간 안내"><p>각 항목을 테두리와 둥근 모서리로 구분해요.</p></Accordion.Item>
        <Accordion.Item value="photo" title="촬영 안내"><p>항목 사이 여백을 두어 독립된 묶음으로 보여줘요.</p></Accordion.Item>
      </Accordion><p className="accordion-doc-note">준비 단계나 정보 묶음을 구분할 때 사용해요.</p></div>
    </div>
    <div className="accordion-doc-comparison">
      <div><h3 className="accordion-doc-label">medium · 기본 크기</h3><Accordion headingLevel={4} aria-label="기본 크기 예시"><Accordion.Item value="date" title="일정 확인" description="작은 화면의 기본 안내"><p>기본 본문은 t7을 사용해요.</p></Accordion.Item><Accordion.Item value="budget" title="예산 확인"><p>내용이 늘어나면 높이도 함께 늘어나요.</p></Accordion.Item></Accordion></div>
      <div><h3 className="accordion-doc-label">large · 넉넉한 크기</h3><Accordion headingLevel={4} size="large" aria-label="큰 크기 예시"><Accordion.Item value="date" title="일정 확인" description="넓은 화면의 주요 안내"><p>기본 본문은 t6을 사용해요.</p></Accordion.Item><Accordion.Item value="budget" title="예산 확인"><p>넓은 화면에서도 글자 크기는 유지해요.</p></Accordion.Item></Accordion></div>
    </div>
    <div>
      <h3 className="accordion-doc-label">배경 강조 없이 사용하기</h3>
      <Accordion headingLevel={4} highlight={false} defaultValue={['schedule']} aria-label="배경 강조 없는 예시">
        <Accordion.Item value="schedule" title="예식 일정 확인"><p>펼치거나 눌러도 제목 영역에 배경색을 표시하지 않아요. 화살표 방향과 펼쳐진 내용으로 상태를 구분해요.</p></Accordion.Item>
        <Accordion.Item value="budget" title="준비 예산 확인"><p>inline과 separated 배치에서 모두 사용할 수 있어요.</p></Accordion.Item>
      </Accordion>
      <pre className="accordion-doc-code"><code>{`<Accordion highlight={false}>
  <Accordion.Item value="schedule" title="예식 일정 확인">
    <p>희망 날짜와 시간대를 확인해요.</p>
  </Accordion.Item>
  <Accordion.Item value="budget" title="준비 예산 확인">
    <p>항목별 예산을 확인해요.</p>
  </Accordion.Item>
</Accordion>`}</code></pre>
      <p className="accordion-doc-note">highlight의 기본값은 true예요. false로 설정하면 호버·누름·펼침 배경색을 제거해요. 키보드로 탐색할 때의 포커스 링은 유지해요.</p>
    </div>
    <div className="accordion-doc-table-wrap" role="region" aria-label="크기별 구성 비교" tabIndex={0}>
      <table className="accordion-doc-table"><thead><tr><th scope="col">구성</th><th scope="col">medium</th><th scope="col">large</th></tr></thead><tbody>
        <tr><th scope="row">제목</th><td><code>t6-medium</code> · {medium.size}px</td><td><code>t5-medium</code> · {large.size}px</td></tr>
        <tr><th scope="row">설명과 기본 본문</th><td><code>t7</code></td><td><code>t6</code></td></tr>
        <tr><th scope="row">트리거 최소 높이</th><td>56px</td><td>64px</td></tr>
        <tr><th scope="row">트리거·패널 안쪽 여백</th><td>16px</td><td>20px</td></tr>
        <tr><th scope="row">아이콘</th><td>20px</td><td>24px</td></tr>
      </tbody></table>
    </div>
    <p className="accordion-doc-note">제목과 설명은 공통 타이포그래피 토큰을 사용해요. 높이는 최소값이며 여러 줄 제목이나 사용자 글자 크기에 맞춰 늘어나요. 패널은 아이콘 유무와 관계없이 항목의 안쪽 여백에 정렬해요.</p>
  </div>;
}

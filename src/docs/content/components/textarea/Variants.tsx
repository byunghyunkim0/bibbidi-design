import { TextArea } from '../../../../components/text-area';
import type { TextAreaVariant } from '../../../../components/text-area';
export function Variants() {
  return <div className="textarea-doc textarea-doc-stack">
    <p className="textarea-doc-intro">Text Field와 같은 형태를 사용해요. 일반 폼에는 box나 line을 권장하고, 큰 글씨가 필요한 짧은 답변에는 big과 hero를 사용해요.</p>
    <div className="textarea-doc-grid">{(['box', 'line', 'big', 'hero'] as TextAreaVariant[]).map((variant) => <div className="textarea-doc-example" key={variant}><h3 className="textarea-doc-label">{variant}</h3><TextArea label="우리의 예식" labelOption="sustain" variant={variant} rows={2} placeholder="함께 꿈꾸는 하루" /></div>)}</div>
    <div><h3 className="textarea-doc-label">Label option · 표시 시점</h3><div className="textarea-doc-grid">
      <TextArea label="항상 보이는 라벨" labelOption="sustain" placeholder="요청 사항을 입력해주세요" rows={2} />
      <TextArea label="값이 있을 때 보이는 라벨" labelOption="appear" placeholder="입력하면 라벨이 나타나요" rows={2} />
    </div></div>
    <pre className="textarea-doc-code"><code>{`<TextArea variant="box" label="요청 사항" labelOption="sustain" />
<TextArea variant="line" label="요청 사항" labelOption="appear" />`}</code></pre>
  </div>;
}

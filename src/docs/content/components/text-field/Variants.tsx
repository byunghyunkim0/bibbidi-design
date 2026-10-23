import { TextField } from '../../../../components/text-field';
import type { TextFieldVariant } from '../../../../components/text-field';
const variants: { variant: TextFieldVariant; description: string }[] = [
  { variant: 'box', description: '여러 항목을 입력하는 일반 폼에 사용해요.' },
  { variant: 'line', description: '밑줄로 입력 영역을 구분해요.' },
  { variant: 'big', description: '한 화면에서 중요한 답변을 강조해요.' },
  { variant: 'hero', description: '한 가지 질문에 집중하는 화면에 사용해요.' },
];
export function Variants() {
  return <div className="text-field-doc">
    <p className="text-field-doc-intro">variant로 형태를 선택해요. box를 기본으로 사용하고, 큰 형태는 짧은 입력에 적용해요. 모두 같은 라벨·도움말·키보드 동작을 제공해요.</p>
    <div className="text-field-doc-grid">{variants.map(({ variant, description }) => <div className="text-field-doc-example" key={variant}>
      <h3 className="text-field-doc-label">{variant}</h3><TextField variant={variant} label="이름" labelOption="sustain" placeholder="홍길동" help={description} />
    </div>)}</div>
    <pre className="text-field-doc-code"><code>{`<TextField variant="box" label="이름" labelOption="sustain" />
<TextField variant="line" label="이름" labelOption="sustain" />
<TextField variant="big" label="이름" labelOption="sustain" />
<TextField variant="hero" label="이름" labelOption="sustain" />`}</code></pre>
  </div>;
}

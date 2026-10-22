import { CategoryExample } from './examples/CategoryExample';

export function Sizes() {
  return (
    <div className="tab-doc">
      <p className="tab-doc-intro">화면의 주요 콘텐츠를 나눌 때는 기본 크기인 <code>large</code>, 작은 영역 안에서는 <code>small</code>을 사용해요. 두 크기 모두 글자 크기에 맞춰 높이가 늘어날 수 있어요.</p>
      <div className="tab-doc-stack">
        <div><h3 className="tab-doc-label">large</h3><CategoryExample label="큰 크기 예제" /></div>
        <div><h3 className="tab-doc-label">small</h3><CategoryExample size="small" label="작은 크기 예제" /></div>
      </div>
    </div>
  );
}

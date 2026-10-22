import { ScrollExample } from './examples/ScrollExample';

export function Sizes() {
  return (
    <div className="scroll-fog-doc">
      <p className="scroll-fog-doc-intro">기본 깊이는 20px이에요. size로 전체 깊이를 바꾸고, sizes로 특정 방향을 덮어써요. 콘텐츠 여백은 자동으로 추가하지 않으므로 페이드가 적용된 방향에 깊이 이상의 패딩을 직접 제공하세요.</p>
      <h3 className="scroll-fog-doc-label">방향별 깊이 · 상단 20px / 하단 80px</h3>
      <ScrollExample sizes={{ top: 20, bottom: 80 }} label="방향별 깊이 예제" />
      <pre className="scroll-fog-doc-code"><code>{`<div style={{ height: 280 }}>
  <ScrollFog sizes={{ top: 20, bottom: 80 }} aria-label="준비 목록" role="region">
    <div style={{ padding: '20px 16px 80px' }}>
      {/* 스크롤할 콘텐츠 */}
    </div>
  </ScrollFog>
</div>`}</code></pre>
    </div>
  );
}

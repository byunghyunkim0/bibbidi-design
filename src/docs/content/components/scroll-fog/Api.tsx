const props = [
  ['children', 'ReactNode', '—', '스크롤할 콘텐츠. 페이드 깊이만큼 콘텐츠 안쪽에 패딩을 제공해요.'],
  ['placement', "ScrollFogPlacement[]", "['top', 'bottom']", 'top / bottom / left / right의 조합. 빈 배열은 페이드를 끄고 스크롤만 유지해요.'],
  ['size', 'number', '20', '공통 페이드 깊이(px). 음수는 0, 유한하지 않은 값은 20으로 적용해요.'],
  ['sizes', 'Partial<Record<ScrollFogPlacement, number>>', '—', '방향별 깊이(px). size보다 우선하며 placement에 포함된 방향에만 적용돼요.'],
  ['hideScrollBar', 'boolean', 'false', '네이티브 스크롤바를 숨겨요. 스크롤 동작은 유지돼요.'],
  ['className / style', 'string / CSSProperties', '—', '바깥 프레임에 적용해요. 크기·배경·테두리를 지정할 수 있어요.'],
  ['tabIndex', 'number', '0', '실제 스크롤 뷰포트의 탭 순서'],
  ['ref', 'Ref<HTMLDivElement>', '—', '실제 스크롤 뷰포트. scrollTo, scrollTop, scrollLeft 등 네이티브 API를 사용할 수 있어요.'],
];

export function Api() {
  return (
    <div className="scroll-fog-doc">
      <p className="scroll-fog-doc-intro">ScrollFog는 프레임과 스크롤 뷰포트로 구성돼요. className과 style은 프레임에, ref·onScroll·aria-* 등 나머지 div 속성은 뷰포트에 전달해요. placement는 효과의 방향을 정하며 스크롤 축을 제한하지 않아요. 각 방향의 실제 페이드 깊이는 뷰포트의 절반을 넘지 않아요.</p>
      <pre className="scroll-fog-doc-code"><code>{`import { useRef } from 'react';
import { ScrollFog } from './components/scroll-fog';
import type { ScrollFogProps, ScrollFogPlacement } from './components/scroll-fog';

function PreparationList() {
  const viewportRef = useRef<HTMLDivElement>(null);

  return (
    <ScrollFog
      ref={viewportRef}
      style={{ height: 280 }}
      placement={['top', 'bottom']}
      sizes={{ top: 20, bottom: 80 }}
      role="region"
      aria-label="결혼 준비"
    >
      <div style={{ padding: '20px 16px 80px' }}>
        {/* 스크롤할 콘텐츠 */}
      </div>
    </ScrollFog>
  );
}`}</code></pre>
      <h3 className="scroll-fog-doc-label scroll-fog-doc-api-label">ScrollFog</h3>
      <div className="scroll-fog-doc-table-wrap" tabIndex={0} role="region" aria-label="ScrollFog 속성 표">
        <table className="scroll-fog-doc-table">
          <thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
          <tbody>{props.map(([name, type, defaultValue, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{defaultValue}</code></td><td>{description}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}

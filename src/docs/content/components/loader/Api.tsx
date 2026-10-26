const props = [
  ['size', "'small' | 'medium' | 'large'", "'medium'", '스피너 크기. small 20px / medium 32px / large 48px'],
  ['type', "'primary' | 'dark' | 'light'", "'primary'", 'primary는 브랜드 스트로크, dark는 중립 전경, light는 흰색 토큰을 사용해요.'],
  ['label', 'string', '—', '스피너 아래의 설명. 줄바꿈을 유지하며, 좁은 화면에서는 자동으로 줄을 바꿔요. 비어 있으면 숨겨진 기본 텍스트를 제공해요.'],
  ['aria-label / aria-labelledby', 'string', '—', '더 구체적인 접근성 이름이나 외부 설명을 연결할 때 사용해요.'],
  ['className / style / id', 'string / CSSProperties / string', '—', '루트 div의 클래스, 인라인 스타일, 식별자'],
  ['ref', 'Ref<HTMLDivElement>', '—', '루트 div 요소 참조'],
];

export function Api() {
  return (
    <div className="loader-doc">
      <p className="loader-doc-intro">표준 <code>div</code> 속성을 전달할 수 있어요. <code>children</code>은 받지 않으며, <code>role="status"</code>, <code>aria-live="polite"</code>, <code>aria-atomic="true"</code>는 컴포넌트가 관리해요. 표시 여부와 요청 상태는 사용하는 화면에서 관리해요.</p>
      <pre className="loader-doc-code"><code>{`import { Loader } from './components/loader';\nimport type { LoaderProps, LoaderSize, LoaderType } from './components/loader';\n\n<Loader\n  size="medium"\n  type="primary"\n  label={'웨딩 정보를\\n불러오고 있어요'}\n/>`}</code></pre>
      <div className="loader-doc-table-wrap" tabIndex={0} role="region" aria-label="Loader 속성 표">
        <table className="loader-doc-table">
          <thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
          <tbody>{props.map(([name, type, defaultValue, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{defaultValue}</code></td><td>{description}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="loader-doc-note">공개 타입: LoaderProps, LoaderSize, LoaderType. 기본 모션은 800ms 선형 반복 회전이며, prefers-reduced-motion: reduce에서는 정지해요. 진행률 값이나 완료 이벤트는 제공하지 않아요.</p>
    </div>
  );
}

import { colors } from './badge-data';

const props = [
  ['color', "'primary' | 'dark' | 'positive' | 'warning' | 'danger' | 'informative'", "'primary'", '항목의 의미에 맞는 색상'],
  ['variant', "'fill' | 'weak'", "'weak'", '강한 배경 또는 약한 배경'],
  ['size', "'xsmall' | 'small' | 'medium' | 'large'", "'small'", '여백과 글자 크기'],
  ['children', 'ReactNode', '필수', '상태나 분류를 설명하는 내용'],
  ['ref', 'Ref<HTMLSpanElement>', '—', '실제 span 요소 참조'],
];

export function Api() {
  return (
    <div className="badge-doc">
      <p className="badge-doc-intro">네이티브 <code>span</code> 요소를 렌더링해요. <code>id</code>, <code>className</code>, <code>style</code>, <code>aria-*</code> 등 표준 span 속성을 전달할 수 있어요.</p>
      <pre className="badge-doc-code"><code>{`import { Badge } from './components/badge';\nimport type { BadgeProps } from './components/badge';\n\n<Badge color="primary" variant="fill" size="small">추천</Badge>\n<Badge color="positive">완료</Badge>\n<Badge color="danger" role="status">저장 실패</Badge>`}</code></pre>
      <div className="badge-doc-table-wrap" tabIndex={0} role="region" aria-label="Badge 속성 표">
        <table className="badge-doc-table">
          <thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
          <tbody>{props.map(([name, type, defaultValue, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{defaultValue}</code></td><td>{description}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="badge-doc-note">공개 타입: BadgeProps, BadgeColor, BadgeVariant, BadgeSize. 기본적으로 포커스를 받지 않고 클릭 동작이나 실시간 알림 역할을 추가하지 않아요.</p>
      <h3 className="badge-doc-subtitle">색상 토큰 연결</h3>
      <p className="badge-doc-intro">아래 이름에는 <code>--color-</code> 접두사를 붙여 사용해요. 왼쪽은 fill, 오른쪽은 weak의 배경이에요. informative의 fill은 파랑 80%와 Ink 20%를 혼합해요.</p>
      <div className="badge-doc-table-wrap" tabIndex={0} role="region" aria-label="Badge 색상 토큰 표">
        <table className="badge-doc-table"><thead><tr><th scope="col">색상</th><th scope="col">배경 토큰 (fill / weak)</th></tr></thead><tbody>{colors.map(({ value, token }) => <tr key={value}><th scope="row"><code>{value}</code></th><td><code>{token}</code></td></tr>)}</tbody></table>
      </div>
    </div>
  );
}

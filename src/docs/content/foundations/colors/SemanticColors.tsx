import { semanticColorGroups } from './color-data';

export function SemanticColors() {
  return (
    <div className="colors-doc">
      <p className="colors-doc-intro">같은 기본 색상도 배경, 글자, 테두리의 역할에 맞춰 이름을 붙여요. 브랜드 배경과 테두리는 골드 팔레트를 사용하고, 골드 위 글자는 진한 중립색으로 표현해요.</p>
      {semanticColorGroups.map((group) => (
        <div className="colors-doc-role-group" key={group.label}>
          <h3>{group.title}<span>{group.label} · {group.colors.length}</span></h3>
          <table className="colors-doc-table">
            <caption className="colors-doc-sr-only">{group.title} 토큰과 HEX 값</caption>
            <thead><tr><th scope="col">토큰 / 역할</th><th scope="col">HEX</th></tr></thead>
            <tbody>
              {group.colors.map((color) => (
                <tr key={color.name}>
                  <th scope="row">
                    <div className="colors-doc-token-cell">
                      <span className="colors-doc-dot" aria-hidden="true" style={{ backgroundColor: `var(${color.cssVariable})` }} />
                      <div><code>{color.name}</code><p>{color.description}</p></div>
                    </div>
                  </th>
                  <td><code>{color.hex}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

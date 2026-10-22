import { currentColorTokens } from './color-data';

export function ColorTokens() {
  return (
    <div className="colors-doc">
      <p className="colors-doc-intro">기본 팔레트와 배경·글자·테두리에 사용하는 CSS 변수예요. 브랜드·주의·오류 토큰은 기본 팔레트를 참조하며, 개요의 색상과 같은 값을 사용해요.</p>
      <table className="colors-doc-table">
        <caption className="colors-doc-sr-only">기본 팔레트와 역할별 CSS 변수 및 HEX 값</caption>
        <thead><tr><th scope="col">CSS 변수 / 역할</th><th scope="col">HEX</th></tr></thead>
        <tbody>
          {currentColorTokens.map((color) => (
            <tr key={color.cssVariable}>
              <th scope="row">
                <div className="colors-doc-token-cell">
                  <span className="colors-doc-dot" aria-hidden="true" style={{ backgroundColor: `var(${color.cssVariable})` }} />
                  <div><code>{color.cssVariable}</code><p>{color.description}</p></div>
                </div>
              </th>
              <td><code>{color.hex}</code></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

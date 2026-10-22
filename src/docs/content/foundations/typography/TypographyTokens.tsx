import { tokenValue } from '../../../lib/token-values';
import { allTypeStyles, brandStyle } from './typography-data';

const foundations = [
  ['--font-family-ui', '제품 UI'],
  ['--font-family-brand', '브랜드 워드마크'],
  ['--font-weight-regular', 'Regular'],
  ['--font-weight-medium', 'Medium'],
  ['--font-weight-bold', 'Bold'],
  ['--font-weight-black', 'Black · 브랜드'],
  ['--letter-spacing-ui', '제품 UI 자간'],
] as const;

export function TypographyTokens() {
  return (
    <div className="typography-doc">
      <p className="typography-doc-intro">미리보기와 제품 UI에서 함께 사용하는 CSS 변수예요. <code>font</code>에 스타일 토큰을 지정하면 글꼴·굵기·크기·행간을 한 번에 적용할 수 있어요. UI 자간은 <code>letter-spacing: var(--letter-spacing-ui)</code>로 별도 지정해요.</p>
      <div className="typography-doc-table-wrap" role="region" aria-label="스타일 토큰" tabIndex={0}>
        <table className="typography-doc-table">
          <caption className="typography-doc-sr-only">타이포그래피 스타일별 CSS 변수와 규격</caption>
          <thead><tr><th scope="col">CSS 변수</th><th scope="col">글꼴 / 굵기</th><th scope="col">크기 / 행간 (px)</th></tr></thead>
          <tbody>
            {allTypeStyles.map((style) => <tr key={style.token}><th scope="row"><code>{style.token}</code></th><td>{style.familyName} / {style.weight}</td><td>{style.size} / {style.lineHeight}</td></tr>)}
            <tr><th scope="row"><code>{brandStyle.token}</code></th><td>{brandStyle.familyName} / {brandStyle.weight}</td><td>{brandStyle.size} / {brandStyle.lineHeight}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="typography-doc-footnote">크기는 rem, 행간은 배수로 정의해요. 표의 px 값은 루트 글자 크기 16px 기준이에요. 개별 값은 <code>--font-size-t1</code>–<code>--font-size-t7</code>, <code>--line-height-t1</code>–<code>--line-height-t7</code>과 브랜드용 <code>--font-size-brand</code>, <code>--line-height-brand</code>로도 사용할 수 있어요.</p>
      <div className="typography-doc-subsection">
        <h3>글꼴·굵기·자간</h3>
        <div className="typography-doc-table-wrap" role="region" aria-label="글꼴·굵기·자간 토큰" tabIndex={0}>
          <table className="typography-doc-table">
            <caption className="typography-doc-sr-only">글꼴·굵기·자간 CSS 변수</caption>
            <thead><tr><th scope="col">CSS 변수</th><th scope="col">값 / 용도</th></tr></thead>
            <tbody>{foundations.map(([token, role]) => <tr key={token}><th scope="row"><code>{token}</code></th><td>{tokenValue(token)}<span className="typography-doc-token-role">{role}</span></td></tr>)}</tbody>
          </table>
        </div>
      </div>
      <div className="typography-doc-subsection">
        <h3>사용 예시</h3>
        <pre className="typography-doc-code"><code>{`.page-title {\n  font: var(--typography-t1);\n}\n\n.body-text {\n  font: var(--typography-t5);\n}\n\n.button-label {\n  font: var(--typography-t6-medium);\n}\n\n.brand-wordmark {\n  font: var(--typography-brand);\n}`}</code></pre>
      </div>
    </div>
  );
}

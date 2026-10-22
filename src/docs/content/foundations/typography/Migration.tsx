import { migrations } from './typography-data';

export function Migration() {
  return (
    <div className="typography-doc">
      <p className="typography-doc-intro">기존 스타일을 아래 기준으로 전환해요. Figma에서는 <code>Bibbidi/Typography</code>의 T1–T7과 T5 Medium, T6 Medium을 선택해요. 크기 / 행간 단위는 px예요.</p>
      <div className="typography-doc-table-wrap" role="region" aria-label="기존 스타일 전환표" tabIndex={0}>
        <table className="typography-doc-table">
          <caption className="typography-doc-sr-only">기존 스타일과 새 타이포그래피 기준 비교</caption>
          <thead><tr><th scope="col">기존 스타일</th><th scope="col">기존 크기 / 행간</th><th scope="col">새 스타일</th><th scope="col">새 크기 / 행간</th></tr></thead>
          <tbody>{migrations.map((item) => <tr key={item.previous}><th scope="row"><code>{item.previous}</code></th><td>{item.before}</td><td>{item.next}</td><td>{item.after}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="typography-doc-footnote">Figma 기준 · 2026.10.22 개정</p>
    </div>
  );
}

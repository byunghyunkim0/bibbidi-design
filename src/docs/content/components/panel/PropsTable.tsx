export function PropsTable({ rows, label }: { rows: string[][]; label: string }) {
  return <div className="panel-doc-table-wrap" tabIndex={0} role="region" aria-label={label}>
    <table className="panel-doc-table"><thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
      <tbody>{rows.map(([name, type, value, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td>{value}</td><td>{description}</td></tr>)}</tbody>
    </table>
  </div>;
}

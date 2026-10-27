export function Api() {
  const rows = [
    ['title', 'ReactNode', '필수', '제목 요소 안의 텍스트와 인라인 표시'],
    ['titleId', 'string', '자동 생성', '제목 ID. 외부 section의 aria-labelledby에 연결해요.'],
    ['description', 'ReactNode', '—', '제목 아래의 보조 설명. div로 감싸요.'],
    ['right', 'ReactNode', '—', '우측 개수·버튼 등. 상태·이벤트·ref는 사용처에서 연결해요.'],
    ['headingLevel', '1 | 2 | 3 | 4 | 5 | 6', '2', '제목의 HTML 계층. 외형은 t6-medium으로 동일해요.'],
    ['horizontalPadding', "'none' | 'small' | 'medium'", 'medium', '한쪽 기준 0 / 20 / 24px. 부모가 여백을 제공하면 none을 사용해요.'],
    ['ref / className / style / aria-*', '표준 header 속성', '—', '루트 header에 전달해요. 상하 여백은 8px, 최소 높이는 40px이에요.'],
  ];
  return <div className="list-header-doc">
    <pre className="list-header-doc-code"><code>{`import { ListHeader } from './components/list-header';
import type { ListHeaderProps, ListHeaderHorizontalPadding }
  from './components/list-header';

<section aria-labelledby="appointments-title">
  <ListHeader title={\`일정 \${appointments.length}개\`}
    titleId="appointments-title" headingLevel={3}
    horizontalPadding="none"
    right={<Button size="small" onClick={openAppointmentForm}>
      일정 추가
    </Button>} />
  {appointmentList}
</section>`}</code></pre>
    <div className="list-header-doc-table-wrap" role="region" aria-label="ListHeader 속성" tabIndex={0}>
      <table><thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
        <tbody>{rows.map(([name, type, value, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td>{value}</td><td>{description}</td></tr>)}</tbody>
      </table>
    </div>
  </div>;
}

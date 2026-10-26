export function Api() {
  const rows = [
    ['title', 'ReactNode', '필수', '제목 요소 안의 텍스트·인라인 콘텐츠'],
    ['description', 'ReactNode', '—', '제목 아래의 보조 설명. div 안에 렌더링해요.'],
    ['navigation', 'ReactNode', '—', '제목 위의 경로 등 보조 탐색. nav의 의미와 내용은 사용처가 제공해요.'],
    ['actions', 'ReactNode', '—', '주요 행동. 버튼의 이벤트·ref·상태는 사용처에서 연결해요.'],
    ['headingLevel', '1 | 2 | 3 | 4 | 5 | 6', '1', '제목의 HTML 단계. 글자 크기에는 영향을 주지 않아요.'],
    ['titleId', 'string', '자동 생성', '제목 요소의 ID. 외부 영역의 aria-labelledby에도 연결할 수 있어요.'],
    ['ref / className / style / aria-* / inert', '표준 header 속성', '—', '루트 header에 전달해요. 기본 접근성 이름은 제목에 연결해요. aria-label 또는 aria-labelledby로 대체할 수 있어요.'],
  ];
  return <div className="page-header-doc">
    <pre className="page-header-doc-code"><code>{`import { PageHeader } from './components/page-header';
import type { PageHeaderProps } from './components/page-header';

<PageHeader
  title="체크리스트"
  description="전체 12개 · 완료 4개"
  actions={<Button size="large" onClick={openTaskForm} ref={addTaskButtonRef}>
    할 일 추가
  </Button>}
/>`}</code></pre>
    <div className="page-header-doc-table-wrap" role="region" aria-label="PageHeader 속성" tabIndex={0}>
      <table><thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
        <tbody>{rows.map(([name, type, value, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td>{value}</td><td>{description}</td></tr>)}</tbody>
      </table>
    </div>
  </div>;
}

const props = [
  ['children', 'ReactNode', '필수', '목록·달력 등 주요 작업 본문'],
  ['navigation', 'ReactNode', '—', '선택적인 카테고리 탐색. 하나의 DOM을 상단 또는 측면에 배치해요.'],
  ['asideOpen', 'boolean', 'false', '보조 영역 열림. false이면 aside 함수를 호출하지 않고 공간도 차지하지 않아요.'],
  ['aside', '(layout: WorkspaceLayoutState) => ReactNode', '—', '현재 배치에 맞는 보조 영역 또는 레이어를 반환해요. asideOpen과 함께 사용해요.'],
  ['className / style / aria-*', '표준 div 속성', '—', '루트 div의 스타일과 접근성 속성'],
  ['ref', 'Ref<HTMLDivElement>', '—', '레이아웃 루트 참조'],
];
const state = [
  ['navigationPlacement', "'top' | 'side'", '탐색 영역의 배치. navigation이 없어도 top을 반환해요.'],
  ['asidePlacement', "'overlay' | 'docked'", '별도 레이어 또는 고정 너비의 병렬 패널'],
  ['isMobile', 'boolean', '뷰포트가 md 중단점 미만인지 여부'],
];

export function Api() {
  return <div className="workspace-layout-doc workspace-layout-doc-stack">
    <p>표준 div 속성을 지원해요. 루트의 data-navigation과 data-aside는 내부에서 정해요. aside 콜백은 렌더 중 실행되므로 훅이나 상태 변경을 호출하지 말고 컴포넌트를 반환하세요.</p>
    <pre className="workspace-layout-doc-code"><code>{`import { WorkspaceLayout } from './components/workspace-layout';
import type {
  WorkspaceLayoutProps, WorkspaceLayoutState,
} from './components/workspace-layout';`}</code></pre>
    <h3 className="workspace-layout-doc-label">WorkspaceLayoutProps</h3>
    <div className="workspace-layout-doc-table-wrap" tabIndex={0} role="region" aria-label="WorkspaceLayout 속성">
      <table className="workspace-layout-doc-table"><thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
        <tbody>{props.map(([name, type, value, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td>{value}</td><td>{description}</td></tr>)}</tbody>
      </table>
    </div>
    <h3 className="workspace-layout-doc-label">WorkspaceLayoutState</h3>
    <div className="workspace-layout-doc-table-wrap" tabIndex={0} role="region" aria-label="WorkspaceLayout 배치 상태">
      <table className="workspace-layout-doc-table"><thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">설명</th></tr></thead>
        <tbody>{state.map(([name, type, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td>{description}</td></tr>)}</tbody>
      </table>
    </div>
    <p>현재 배치의 data 값은 탐색이 없을 때 navigation=none, 보조 영역이 없거나 닫혀 있으면 aside=none이에요. 최초 렌더는 top·overlay로 시작하며, DOM 측정 후 화면을 그리기 전에 배치를 갱신해요. CSS 중단점과 토큰 변경 시에는 PageContainer.css·WorkspaceLayout.css의 미디어 조건도 함께 확인하세요.</p>
  </div>;
}

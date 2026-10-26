import { PropsTable } from './PropsTable';

export function Api() {
  return <div className="panel-doc">
    <pre className="panel-doc-code"><code>{`import { Panel } from './components/panel';
import type { PanelProps, PanelHeaderProps } from './components/panel';`}</code></pre>
    <h3>PanelProps</h3>
    <PropsTable label="Panel 속성" rows={[
      ['children', 'ReactNode', '필수', '스크롤 가능한 본문'],
      ['header', 'ReactNode', '—', 'Panel.Header, TopNavigation 또는 직접 구성한 헤더'],
      ['footer', 'ReactNode', '—', '고정된 하단 액션. 생략하면 영역을 만들지 않아요.'],
      ['className / style / aria-*', '표준 div 속성', '—', '루트 div에 전달해요. 부모에서 높이와 배치를 정해요.'],
      ['ref', 'Ref<HTMLDivElement>', '—', '루트 div 참조'],
    ]} />
    <h3>Panel.Header · PanelHeaderProps</h3>
    <PropsTable label="Panel.Header 속성" rows={[
      ['title', 'ReactNode', 'heading과 둘 중 하나 필수', '기본 제목 요소 안의 텍스트·인라인 콘텐츠'],
      ['heading', 'ReactNode', 'title과 둘 중 하나 필수', '기본 제목 요소를 대체하는 전체 영역. 자체 제목·메뉴·편집 form을 조합할 때 사용해요. titleId와 headingLevel은 적용되지 않아요.'],
      ['titleId', 'string', '—', '제목 ID. 외부 aside나 PanelOverlay의 aria-labelledby에 연결해요.'],
      ['subtitle', 'ReactNode', '—', '제목 아래 보조 설명'],
      ['actions', 'ReactNode', '—', '닫기·더보기 등 헤더 액션'],
      ['headingLevel', '1 | 2 | 3 | 4 | 5 | 6', '2', '제목의 HTML 단계'],
      ['ref / className / style', '표준 header 속성', '—', '헤더 요소에 전달해요.'],
    ]} />
    <p>본문 여백은 루트의 CSS 변수 <code>--panel-body-padding</code>으로 조정할 수 있어요. 너비는 부모가 정하며, 나란히 표시하는 패널의 너비는 WorkspaceLayout이 제공해요. Panel 자체에는 open·onClose·반응형 전환 기능이 없어요.</p>
  </div>;
}

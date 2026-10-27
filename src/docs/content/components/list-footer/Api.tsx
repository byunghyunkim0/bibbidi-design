export function Api() {
  const rows = [
    ['children', 'ReactNode', '—', '버튼 문구. 동작과 대상이 드러나는 텍스트를 넣어요.'],
    ['icon', 'ReactNode', '—', '문구 앞의 장식 아이콘. SVG는 16px로 표시하며 보조 기술에서 숨겨요.'],
    ['border', "'full' | 'indented' | 'none'", 'full', '상단 구분선. indented는 양쪽 콘텐츠 여백을 따라가요.'],
    ['horizontalPadding', "'none' | 'small' | 'medium'", 'medium', 'ListHeader·ListRow와 같은 한쪽 기준 0 / 20 / 24px 여백이에요.'],
    ['loading', 'boolean', 'false', '아이콘을 로딩 표시로 바꾸고 반복 실행을 막아요. 포커스를 유지하고 aria-busy·aria-disabled를 설정해요.'],
    ['disabled', 'boolean', 'false', '네이티브 비활성 상태. Tab 순서에서 제외돼요.'],
    ['type', "'button' | 'submit' | 'reset'", 'button', '폼 안에서도 기본적으로 제출하지 않아요.'],
    ['onClick', 'MouseEventHandler<HTMLButtonElement>', '—', '사용 가능한 상태에서 실행해요. 데이터 조회·펼침 상태는 사용처가 관리해요.'],
    ['aria-label / aria-controls / aria-expanded', '표준 button 속성', '—', '동작의 이름, 대상 목록, 펼침 여부를 필요에 맞게 연결해요.'],
    ['ref / className / style / 나머지 속성', '표준 button 속성', '—', '루트 button에 전달해요. 최소 높이는 48px, 상하 여백은 12px이에요.'],
  ];
  return <div className="list-footer-doc">
    <pre className="list-footer-doc-code"><code>{`import { ListFooter } from './components/list-footer';
import type {
  ListFooterProps, ListFooterBorder, ListFooterHorizontalPadding,
} from './components/list-footer';

<ListFooter icon={<Plus />} border="indented"
  loading={isFetching} disabled={!hasNextPage}
  aria-label="준비 일정 더 보기" aria-controls="schedule-list"
  onClick={fetchNextPage}>
  더 보기
</ListFooter>`}</code></pre>
    <div className="list-footer-doc-table-wrap" role="region" aria-label="ListFooter 속성" tabIndex={0}>
      <table><thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
        <tbody>{rows.map(([name, type, value, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td>{value}</td><td>{description}</td></tr>)}</tbody>
      </table>
    </div>
    <p>색상은 중립 보조 전경, 글꼴은 t6-medium을 사용해요. 목록 전체의 배치는 사용처에서 정하고, 내부 클래스에 의존해 외형을 덮어쓰지 않아요. 로딩 중의 문구와 상태 안내는 사용처에서 전달해요. aria-disabled를 직접 true로 전달해도 클릭 실행을 막아요.</p>
  </div>;
}

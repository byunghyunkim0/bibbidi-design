const tables = [
  { title: 'ListRowProps', rows: [
    ['contents (필수)', 'ReactNode', '—', '항목의 주요 내용. ListRow.Texts 또는 직접 구성한 본문'],
    ['left / right', 'ReactNode', '—', '식별용 에셋 / 보조 정보 또는 독립적인 컨트롤'],
    ['leftAlignment / rightAlignment', "'top' | 'center'", 'center', '각 영역의 수직 정렬'],
    ['border', "'indented' | 'none'", 'indented', '행 위의 들여쓴 구분선. 첫 행은 none 권장'],
    ['verticalPadding', "'small' | 'medium' | 'large' | 'xlarge'", 'medium', '한쪽 기준 상하 여백: 8 / 12 / 16 / 24px'],
    ['horizontalPadding', "'none' | 'small' | 'medium'", 'medium', '한쪽 기준 좌우 여백: 0 / 20 / 24px. 부모가 여백을 제공하면 none'],
    ['withArrow', 'boolean', 'false', '오른쪽 끝의 장식용 화살표'],
    ['onClick', 'MouseEventHandler<HTMLButtonElement>', '—', '지정하면 type="button"으로 렌더링. 생략하면 div'],
    ['withTouchEffect', 'boolean', 'true', '행 버튼의 호버·누름 배경. 정적 행에는 적용하지 않아요.'],
    ['selected', 'boolean', 'false', '선택한 행에 약한 Gold 배경과 왼쪽 강조선 표시. 접근성 속성은 사용처에서 지정'],
    ['disabled', 'boolean', 'false', '행 버튼의 실행·초점을 차단. 정적 행의 내부 컨트롤은 개별 설정 필요'],
    ['disabledStyle', "'type1' | 'type2'", 'type1', 'type1은 콘텐츠를 연하게, type2는 중립 배경도 표시'],
    ['aria-disabled', 'boolean | "true" | "false"', '—', '행 버튼의 탭 순서를 유지하며 실행을 차단'],
    ['ref', 'Ref<HTMLButtonElement> | Ref<HTMLDivElement>', '—', 'onClick 유무에 맞는 루트 DOM 참조. 시각 효과 메서드는 없어요.'],
  ] },
  { title: 'ListRowDescriptionProps', rows: [
    ['term / description (필수)', 'ReactNode', '—', '이름(dt)과 값(dd). dl의 직접 자식으로 사용해요.'],
    ['border / verticalPadding / horizontalPadding', 'ListRow의 동일 속성과 같은 타입', 'indented / medium / medium', '일반 행과 같은 여백과 구분선'],
    ['className / style / ref', '기본 div 속성', '—', '행의 루트 div에 적용해요. onClick·role·children은 지원하지 않아요.'],
  ] },
  { title: 'ListRowTextsProps', rows: [
    ['top (필수)', 'ReactNode', '—', '주요 텍스트. t6-medium'],
    ['middle / bottom', 'ReactNode', '—', '보충 정보. 전달한 영역만 렌더링하며 t7 사용'],
    ['align', "'left' | 'right'", 'left', '텍스트 정렬. 오른쪽 보조 정보에는 right 사용'],
  ] },
  { title: 'ListRowAssetProps', rows: [
    ['children', 'ReactNode', '—', '아이콘, 이미지, 짧은 텍스트 등의 에셋'],
    ['shape', "'original' | 'squircle' | 'card' | 'square' | 'circle'", 'squircle', '배경과 마스킹 형태. squircle은 둥근 사각형, card는 세로형'],
    ['size', "'xsmall' | 'small' | 'medium'", 'small', '틀 높이: 32 / 40 / 48px. card의 너비는 높이의 ¾'],
  ] },
  { title: 'ListRowLoaderProps', rows: [
    ['type', "'square' | 'circle' | 'bar'", 'square', '왼쪽 에셋 모양. bar는 에셋 없이 텍스트 막대만 표시'],
    ['verticalPadding / horizontalPadding', 'ListRow의 동일 속성과 같은 타입', 'medium', '실제 행과 맞출 상하·좌우 여백'],
    ['aria-label', 'string', '항목을 불러오는 중', '로딩 상태의 접근 가능한 이름'],
  ] },
];

export function Api() {
  return <div className="list-row-doc list-row-doc-stack">
    <p className="list-row-doc-intro">Bibbidi에서 제공하는 인터페이스예요. ListRow는 onClick 유무에 따라 button 또는 div의 표준 속성을 지원해요. children 대신 contents를 사용하며, 행 버튼의 type은 button으로 고정돼요. Description은 dl 안의 이름·값 쌍, Texts·Asset은 span, Loader는 div로 구성돼요. className·style·ref는 각 컴포넌트의 루트에 적용돼요.</p>
    <pre className="list-row-doc-code"><code>{`import { ListRow } from './components/list-row';
import type { ListRowProps, ListRowDescriptionProps, ListRowTextsProps, ListRowAssetProps,
  ListRowLoaderProps, ListRowVerticalPadding,
  ListRowHorizontalPadding } from './components/list-row';

<ul aria-label="준비 일정">
  <li>
    <ListRow
      border="none"
      contents={<ListRow.Texts top="방문 일정" bottom="예약 정보를 확인해요" />}
      withArrow
      onClick={openSchedule}
    />
  </li>
</ul>`}</code></pre>
    {tables.map(({ title, rows }) => <div key={title}>
      <h3 className="list-row-doc-label">{title}</h3>
      <div className="list-row-doc-table-wrap" role="region" aria-label={`${title} 속성 표`} tabIndex={0}><table className="list-row-doc-table">
        <thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
        <tbody>{rows.map(([name, type, defaultValue, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{defaultValue}</code></td><td>{description}</td></tr>)}</tbody>
      </table></div>
    </div>)}
  </div>;
}

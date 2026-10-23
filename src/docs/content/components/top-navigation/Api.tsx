const rootProps = [
  ['title', 'ReactNode', '필수', '화면 제목. 문자열·Brand·버튼 등을 사용할 수 있어요. 복잡한 제목의 크기는 직접 제한하세요.'],
  ['variant', "'root' | 'standard'", "'standard'", 'Root는 시작 정렬·큰 제목, Standard는 가운데 정렬이 기본이에요.'],
  ['subtitle', 'string', '—', '제목 아래 한 줄 보조 설명. 넘치면 말줄임해요.'],
  ['leading', 'ReactNode', '—', '좌측 액션. BackButton 또는 CloseButton을 권장해요.'],
  ['actions', 'ReactNode', '—', '우측 액션. 아이콘 1~2개 또는 텍스트 버튼 1개를 권장해요.'],
  ['titleAlign', "'start' | 'center'", 'variant에 따름', '제목 정렬. center는 좌우 영역의 너비를 측정해 바의 중앙을 유지해요.'],
  ['headingLevel', "1 | 2 | 3 | 'none'", '1', '제목의 HTML 요소. none은 div로 표시해요.'],
  ['sticky', 'boolean', 'true', '가장 가까운 스크롤 컨테이너 상단에 고정해요.'],
  ['safeArea', 'boolean', 'false', '상단에 env(safe-area-inset-top) 여백을 적용해요.'],
  ['divider', 'boolean', 'false', '하단 경계선을 표시해요. 높이에는 영향을 주지 않아요.'],
  ['ref', 'Ref<HTMLElement>', '—', 'header 요소 참조. aria-label·className·style 등 header 속성도 전달해요.'],
];
const iconProps = [
  ['icon', 'ReactNode', '필수', '장식용 아이콘. 내부에 별도 상호작용 요소는 넣지 마세요.'],
  ['aria-label', 'string', '필수', '아이콘이 실행하는 동작의 이름'],
  ['variant', "'clear' | 'fill' | 'border'", "'clear'", '기존 IconButton의 표현 방식'],
  ['disabled / loading', 'boolean', 'false', '버튼을 비활성화하거나 중복 실행을 막아요.'],
  ['color / bgColor', 'string', 'currentColor / neutral-weak', '아이콘 / 상호작용 배경 색상. 기본은 현재 내비게이션 색상을 따라요.'],
  ['ref', 'Ref<HTMLButtonElement>', '—', '실제 버튼 참조. 네이티브 버튼 속성과 이벤트를 전달해요.'],
];
const textProps = [
  ['children', 'ReactNode', '—', '저장·완료 등 짧은 동작 이름'],
  ['loading', 'boolean', 'false', '라벨 너비를 유지한 채 로더와 aria-busy를 표시하고 재실행을 막아요.'],
  ['disabled', 'boolean', 'false', '버튼 비활성화. aria-disabled=true도 동일하게 처리해요.'],
  ['type', "'button' | 'submit' | 'reset'", "'button'", '폼 저장에 사용할 때 submit과 form을 함께 지정할 수 있어요.'],
  ['ref', 'Ref<HTMLButtonElement>', '—', '버튼 참조. form·onClick·aria-label 등 네이티브 속성도 전달해요.'],
];
function PropsTable({ title, rows }: { title: string; rows: string[][] }) {
  return <div><h3 className="top-navigation-doc-label">{title}</h3><div className="top-navigation-doc-table-wrap" tabIndex={0} role="region" aria-label={`${title} 속성 표`}>
    <table className="top-navigation-doc-table"><thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead><tbody>{rows.map(([name, type, fallback, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{fallback}</code></td><td>{description}</td></tr>)}</tbody></table>
  </div></div>;
}
export function Api() {
  return <div className="top-navigation-doc top-navigation-doc-stack">
    <p className="top-navigation-doc-intro">TopNavigation은 header 안에 좌측·제목·우측 영역을 배치해요. 기본적으로 제목 ID로 header의 접근성 이름을 연결해요. 페이지당 적절한 제목 계층을 지정하고, 라우팅과 저장은 화면 콜백으로 연결하세요.</p>
    <pre className="top-navigation-doc-code"><code>{`import { useState } from 'react';
import { Share2 } from 'lucide-react';
import { TopNavigation } from './components/top-navigation';
import type { TopNavigationProps, TopNavigationVariant,
  TopNavigationTitleAlign } from './components/top-navigation';

function NoteEditor({ goToNotes }: { goToNotes: () => void }) {
  const [title, setTitle] = useState('');
  const [saved, setSaved] = useState(false);
  return (
    <>
      <TopNavigation title="노트 작성"
        leading={<TopNavigation.CloseButton onClick={goToNotes} />}
        actions={
          <TopNavigation.TextButton type="submit" form="note-editor"
            disabled={!title.trim()}>
            저장
          </TopNavigation.TextButton>
        }
      />
      <form id="note-editor" onSubmit={(event) => {
        event.preventDefault();
        setSaved(true);
      }}>
        <label>노트 제목
          <input value={title} onChange={(event) => {
            setTitle(event.target.value);
            setSaved(false);
          }} required />
        </label>
        <p role="status">{saved ? '저장했어요.' : ''}</p>
      </form>
    </>
  );
}

// 상세 화면에서는 화면의 이동 정책에 맞춘 콜백을 연결해요.
<TopNavigation title="웨딩홀 상세" subtitle="서울 · 강남구"
  leading={<TopNavigation.BackButton onClick={goToVenueList} />}
  actions={<TopNavigation.IconButton icon={<Share2 />}
    aria-label="웨딩홀 공유" onClick={shareVenue} />}
/>`}</code></pre>
    <PropsTable title="TopNavigationProps" rows={rootProps} />
    <PropsTable title="TopNavigationIconButtonProps" rows={iconProps} />
    <div><h3 className="top-navigation-doc-label">BackButton · CloseButton</h3><p className="top-navigation-doc-intro">TopNavigationIconButtonProps에서 icon을 제외한 속성을 사용해요. 아이콘은 각각 ChevronLeft·X이며 aria-label은 “뒤로가기”·“닫기”가 기본이에요. 실제 이동·종료를 수행할 onClick을 지정하세요. 아이콘 크기는 24px로 통일해요.</p></div>
    <PropsTable title="TopNavigationTextButtonProps" rows={textProps} />
    <div><h3 className="top-navigation-doc-label">TopNavigationBrandProps</h3><p className="top-navigation-doc-intro">네이티브 a 속성과 ref를 받아요. children은 문자열이며 기본값은 bibbidi예요. aria-label은 “비비디 홈”이 기본이고 href를 지정해 홈 링크로 사용해요. 다른 브랜드 이름을 전달하면 접근성 이름도 함께 바꾸세요.</p><pre className="top-navigation-doc-code"><code>{`<TopNavigation variant="root"
  title={<TopNavigation.Brand href="/" />}
/>

// Router Link 등 프로젝트의 링크를 title 슬롯에 직접 넣을 수도 있어요.
// 하위 버튼 타입도 각각 export해요.
import type {
  TopNavigationIconButtonProps, TopNavigationBackButtonProps,
  TopNavigationCloseButtonProps, TopNavigationTextButtonProps,
  TopNavigationBrandProps,
} from './components/top-navigation';`}</code></pre></div>
    <p className="top-navigation-doc-note">--top-navigation-offset으로 sticky의 상단 위치를 지정해요. 기본값은 0px이에요. 부모의 overflow 설정은 sticky 기준에 영향을 줘요. 아이콘 액션의 개수는 컴포넌트가 자동으로 줄이지 않으므로 작은 화면에서 제목 공간을 확인하세요.</p>
  </div>;
}

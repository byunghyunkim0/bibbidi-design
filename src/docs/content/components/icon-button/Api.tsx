const rows = [
  ['icon', 'ReactNode', '필수', '장식용 SVG·이미지 등 아이콘. 중첩된 인터랙티브 요소는 넣지 않아요.'],
  ['aria-label', 'string', '필수', '버튼이 실행할 동작의 이름. 빈 문자열을 사용하지 않아요.'],
  ['variant', "'clear' | 'fill' | 'border'", "'clear'", '배경 없음, 배경 채움, 테두리 형태.'],
  ['iconSize', 'number', '24', '아이콘 크기(px). 양수를 전달해요. 클릭 영역은 최소 44px이에요.'],
  ['color', 'string', 'var(--color-fg-neutral)', '아이콘의 currentColor. 고정 색상 이미지에는 적용되지 않아요.'],
  ['bgColor', 'string', 'var(--color-bg-neutral-weak)', 'fill의 기본 배경, clear·border의 hover·pressed 배경.'],
  ['loading', 'boolean', 'false', '아이콘 대신 로더를 표시하고 실행을 막아요. 초점과 크기는 유지해요.'],
  ['disabled', 'boolean', 'false', '네이티브 비활성화. 실행을 막고 Tab 순서에서 제외해요.'],
  ['aria-disabled', 'boolean | "true" | "false"', '—', '초점을 유지하면서 실행을 막아요.'],
  ['aria-pressed', 'boolean | "mixed"', '—', '토글 상태. 선택값과 아이콘 모양·색상은 호출부에서 관리해요.'],
];
export function Api() {
  return <div className="icon-button-doc">
    <pre className="icon-button-doc-code"><code>{`import { Search } from 'lucide-react';
import { IconButton } from './components/icon-button';
import type { IconButtonProps, IconButtonVariant } from './components/icon-button';

<IconButton icon={<Search />} aria-label="검색하기" onClick={openSearch} />`}</code></pre>
    <div className="icon-button-doc-table-wrap" tabIndex={0} role="region" aria-label="IconButton 속성 표"><table className="icon-button-doc-table"><thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead><tbody>{rows.map(([name, type, value, detail]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{value}</code></td><td>{detail}</td></tr>)}</tbody></table></div>
    <p className="icon-button-doc-note">표준 button 속성인 ref, onClick, type, title, className, style, aria-expanded 등을 지원해요. 기본 type은 button이에요. children 대신 icon을 사용하세요. aria-busy는 loading일 때 자동으로 true가 돼요. 비활성·로딩 상태에서는 마우스와 키보드의 클릭 실행을 모두 막아요.</p>
  </div>;
}

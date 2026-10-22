const rootProps = [
  ['trigger', 'ReactElement<button props>', '필수', '네이티브 button 또는 버튼 속성·ref를 전달하는 Button·IconButton. type은 button으로 설정돼요.'],
  ['children', 'ReactNode', '필수', 'Menu.Label, Item, CheckboxItem, Separator를 조합해요. Fragment로 묶어도 돼요.'],
  ['aria-label', 'string', '필수', '열린 메뉴의 접근성 이름'],
  ['open / defaultOpen', 'boolean', 'false', '외부 제어 열림 / 초기 내부 열림. 함께 사용하지 마세요.'],
  ['onOpenChange', '(open: boolean) => void', '—', '열기·닫기 요청을 전달해요. 외부 제어 시 상태를 갱신하세요.'],
  ['placement', 'MenuPlacement', "'bottom-start'", '상하좌우 방향과 start·end 정렬. 화면에 맞춰 방향과 위치를 조정해요.'],
  ['width', 'number', '240', '목록 너비(px). 최소 160px, 화면 너비에서 양옆 여백을 뺀 크기 이내로 표시해요.'],
  ['disabled', 'boolean', 'false', '트리거와 메뉴 열기를 비활성화해요. 트리거 자체의 disabled·aria-disabled도 적용해요.'],
  ['className / style', 'string / CSSProperties', '—', '포털에 표시되는 메뉴 패널에 적용해요. 위치·너비는 전용 속성을 사용하세요.'],
];
const itemProps = [
  ['children', 'ReactNode', '필수', '항목의 이름. 내부에 버튼·링크·입력 요소는 넣지 마세요.'],
  ['prefix / suffix', 'ReactNode', '—', '앞쪽 아이콘 / 뒤쪽 보조 표시. 장식용으로 접근성 트리에서 숨겨요.'],
  ['description', 'string', '—', '항목 이름 아래 보충 설명'],
  ['onSelect', '() => void', '—', '일반 항목 실행 시 호출해요.'],
  ['tone', "'default' | 'critical'", "'default'", '일반 또는 위험 동작의 색상'],
  ['closeOnSelect', 'boolean', 'true', '동작 실행 후 메뉴를 닫고 트리거로 초점을 돌려요.'],
  ['disabled', 'boolean', 'false', '실행과 키보드 탐색에서 제외해요. aria-disabled도 동일하게 처리해요.'],
  ['textValue', 'string', '텍스트 children', '문자 키 탐색에 사용하는 이름. 복잡한 children을 쓰면 직접 지정하세요.'],
  ['ref', 'Ref<HTMLButtonElement>', '—', '항목 버튼 참조. className·style·onClick 등 버튼 속성도 전달해요.'],
];
const checkProps = [
  ['checked', 'boolean', '필수', '부모에서 관리하는 체크 상태'],
  ['onCheckedChange', '(checked: boolean) => void', '—', '다음 체크 상태를 전달해요. 부모에서 checked를 갱신하세요.'],
  ['closeOnSelect', 'boolean', 'false', '체크 후 닫을지 결정해요. 기본은 열린 채로 유지해요.'],
];
function PropsTable({ title, rows }: { title: string; rows: string[][] }) {
  return <div><h3 className="menu-doc-label">{title}</h3><div className="menu-doc-table-wrap" tabIndex={0} role="region" aria-label={`${title} 속성 표`}>
    <table className="menu-doc-table"><thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead><tbody>{rows.map(([name, type, fallback, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{fallback}</code></td><td>{description}</td></tr>)}</tbody></table>
  </div></div>;
}
export function Api() {
  return <div className="menu-doc menu-doc-stack">
    <p className="menu-doc-intro">Menu는 role="menu" 패널과 menuitem·menuitemcheckbox 버튼으로 구성돼요. 실제 초점이 항목 사이를 이동해요. 트리거에는 aria-haspopup·aria-expanded·aria-controls를 자동 연결하고, 기존 이벤트와 ref를 유지해요.</p>
    <pre className="menu-doc-code"><code>{`import { useState } from 'react';
import { Menu } from './components/menu';
import type { MenuProps, MenuItemProps,
  MenuCheckboxItemProps, MenuPlacement } from './components/menu';
import { Button } from './components/button';

function NoteMenu() {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  return (
    <Menu open={open} onOpenChange={setOpen}
      aria-label="노트 작업" placement="bottom-end"
      trigger={<Button size="medium">작업</Button>}>
      <Menu.Label>노트 관리</Menu.Label>
      <Menu.Item onSelect={() => console.log('수정 요청')}>
        수정하기
      </Menu.Item>
      <Menu.CheckboxItem checked={saved} onCheckedChange={setSaved}>
        즐겨찾기
      </Menu.CheckboxItem>
      <Menu.Separator />
      <Menu.Item tone="critical"
        onSelect={() => console.log('삭제 확인 요청')}>
        삭제하기
      </Menu.Item>
    </Menu>
  );
}`}</code></pre>
    <PropsTable title="MenuProps" rows={rootProps} /><PropsTable title="MenuItemProps" rows={itemProps} />
    <div><PropsTable title="MenuCheckboxItemProps" rows={checkProps} /><p className="menu-doc-note">MenuItemProps에서 tone·onSelect를 제외한 속성을 함께 사용해요. 체크 상태는 열림 상태와 별도로 관리하고, 폼에 자동 제출되지 않아요.</p></div>
    <div><h3 className="menu-doc-label">MenuPlacement</h3><pre className="menu-doc-code"><code>{`type MenuPlacement =
  | 'top' | 'top-start' | 'top-end'
  | 'bottom' | 'bottom-start' | 'bottom-end'
  | 'left' | 'left-start' | 'left-end'
  | 'right' | 'right-start' | 'right-end';`}</code></pre></div>
    <p className="menu-doc-note">Menu.Label은 비상호작용 제목, Menu.Separator는 구분선이에요. 두 컴포넌트는 div 속성과 ref를 받아요. 패널은 body에 포털로 표시하며 열린 네이티브 dialog 안에서는 해당 dialog에 표시해요. 중첩 서브메뉴와 폼 입력은 지원하지 않아요. 트리거의 onClick·onKeyDown에서 preventDefault()를 호출하면 기본 열기를 막고, 항목의 onClick에서는 실행을 막을 수 있어요.</p>
  </div>;
}

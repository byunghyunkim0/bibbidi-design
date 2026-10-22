import { ChevronDown } from 'lucide-react';
import { Menu } from '../../../../components/menu';
import type { MenuPlacement } from '../../../../components/menu';
import { Button } from '../../../../components/button';
import { Preview } from '../../../components/Preview';

export function Placement() {
  return <div className="menu-doc menu-doc-stack">
    <p className="menu-doc-intro">상하좌우 방향과 start·end 정렬을 조합해요. 정렬을 생략하면 트리거 중앙에 맞춰요. 지정한 방향에 공간이 부족하면 반대편으로 전환하고, 화면 가장자리에서는 목록 위치와 높이를 조정해요. 긴 목록은 내부에서 스크롤돼요.</p>
    <Preview title="Placement" caption="버튼마다 다른 방향으로 메뉴를 열어요">
      <div className="menu-doc-placement-grid">{(['top', 'bottom', 'left', 'right'] as MenuPlacement[]).map((placement) => <Menu key={placement} aria-label={`${placement} 위치 예제`} placement={placement} width={200}
        trigger={<Button size="medium" variant="weak" color="dark">{placement}<ChevronDown size={14} aria-hidden="true" /></Button>}>
        <Menu.Label>{placement} 방향</Menu.Label><Menu.Item>수정하기</Menu.Item><Menu.Item>공유하기</Menu.Item>
      </Menu>)}</div>
    </Preview>
    <pre className="menu-doc-code"><code>{`<Menu aria-label="노트 작업"
  placement="bottom-end" width={240}
  trigger={<IconButton icon={<Ellipsis />} aria-label="더보기" />}>
  <Menu.Item onSelect={editNote}>수정하기</Menu.Item>
</Menu>`}</code></pre>
    <p className="menu-doc-note">기본 위치는 bottom-start예요. 모바일처럼 가로 공간이 좁으면 상하 방향을 우선 사용하세요. 트리거는 네이티브 button 또는 버튼 속성과 ref를 전달하는 Button·IconButton을 사용해요.</p>
  </div>;
}

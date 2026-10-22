import { useState } from 'react';
import { Bell, Bookmark, ChevronDown, Copy, Pencil, Share2 } from 'lucide-react';
import { Menu } from '../../../../components/menu';
import { Button } from '../../../../components/button';
import { Preview } from '../../../components/Preview';

export function Composition() {
  const [lastAction, setLastAction] = useState('—');
  const [saved, setSaved] = useState(false);
  const [notifications, setNotifications] = useState(true);
  return <div className="menu-doc menu-doc-stack">
    <p className="menu-doc-intro">Menu는 트리거와 떠 있는 목록으로 구성돼요. Label로 맥락을 알리고, Item으로 동작을 실행하거나 CheckboxItem으로 설정을 바꿔요. Separator는 성격이 다른 항목을 나눠요.</p>
    <Preview title="Actions & settings" caption="동작은 실행 후 닫히고, 체크는 목록을 유지해요">
      <div className="menu-doc-examples">
        <div><span className="menu-doc-example-label">동작 메뉴</span><Menu aria-label="체크리스트 작업" trigger={<Button size="medium" variant="weak" color="dark">작업<ChevronDown size={16} aria-hidden="true" /></Button>}>
          <Menu.Label>체크리스트</Menu.Label>
          <Menu.Item prefix={<Pencil />} onSelect={() => setLastAction('수정하기')}>수정하기</Menu.Item>
          <Menu.Item prefix={<Copy />} onSelect={() => setLastAction('복제하기')}>복제하기</Menu.Item>
          <Menu.Separator />
          <Menu.Item prefix={<Share2 />} suffix="↗" onSelect={() => setLastAction('공유하기')}>공유하기</Menu.Item>
        </Menu><p className="menu-doc-feedback" role="status">실행한 작업: {lastAction}</p></div>
        <div><span className="menu-doc-example-label">체크 메뉴</span><Menu aria-label="표시 설정" trigger={<Button size="medium" variant="weak" color="dark">표시 설정<ChevronDown size={16} aria-hidden="true" /></Button>}>
          <Menu.Label>노트 설정</Menu.Label>
          <Menu.CheckboxItem checked={saved} onCheckedChange={setSaved} prefix={<Bookmark />}>즐겨찾기</Menu.CheckboxItem>
          <Menu.CheckboxItem checked={notifications} onCheckedChange={setNotifications} prefix={<Bell />} description="내용이 바뀌면 알려드려요">변경 알림 받기</Menu.CheckboxItem>
        </Menu><p className="menu-doc-feedback" role="status">즐겨찾기 {saved ? '켜짐' : '꺼짐'} · 알림 {notifications ? '켜짐' : '꺼짐'}</p></div>
      </div>
    </Preview>
    <p className="menu-doc-note">prefix와 suffix는 장식용 아이콘이나 보조 표시에 사용해요. 항목 안에는 별도 버튼·링크·입력 요소를 넣지 않아요. 체크 상태는 부모의 checked와 onCheckedChange로 관리하므로 메뉴를 닫아도 유지돼요.</p>
    <pre className="menu-doc-code"><code>{`const [notifications, setNotifications] = useState(true);

<Menu aria-label="표시 설정" trigger={<Button>표시 설정</Button>}>
  <Menu.Label>알림</Menu.Label>
  <Menu.CheckboxItem checked={notifications}
    onCheckedChange={setNotifications}
    description="내용이 바뀌면 알려드려요">
    변경 알림 받기
  </Menu.CheckboxItem>
</Menu>`}</code></pre>
  </div>;
}

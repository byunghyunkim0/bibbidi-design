import { useState } from 'react';
import { Check, Ellipsis, Trash2 } from 'lucide-react';
import { Menu } from '../../../../components/menu';
import { Button } from '../../../../components/button';
import { IconButton } from '../../../../components/icon-button';
import { Preview } from '../../../components/Preview';

export function States() {
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState('');
  return <div className="menu-doc menu-doc-stack">
    <p className="menu-doc-intro">선택 가능한 항목에는 Ink 텍스트를, 켜진 체크 항목에는 연한 Gold 배경을 사용해요. 위험한 동작은 Critical 색상으로 구분하고, 실행할 수 없는 항목은 흐리게 표시하며 탐색에서 제외해요.</p>
    <Preview title="States & controlled menu" caption="오른쪽 더보기 버튼으로 상태별 항목을 확인해요">
      <div className="menu-doc-state-example">
        <div className="menu-doc-state-heading"><div><strong>상태별 메뉴</strong><p>삭제는 확인 단계로 연결하세요.</p></div>
          <Menu aria-label="상태별 노트 작업" open={open} onOpenChange={setOpen}
            trigger={<IconButton icon={<Ellipsis />} aria-label="상태별 더보기" variant="border" />} placement="bottom-end">
            <Menu.Label>노트 관리</Menu.Label>
            <Menu.Item onSelect={() => setFeedback('기본 동작을 실행했어요.')}>기본 동작</Menu.Item>
            <Menu.CheckboxItem checked onCheckedChange={() => {}} disabled>켜짐 · 비활성</Menu.CheckboxItem>
            <Menu.Item disabled description="준비가 완료되면 사용할 수 있어요">사용할 수 없는 동작</Menu.Item>
            <Menu.Separator />
            <Menu.Item tone="critical" prefix={<Trash2 />} onSelect={() => setFeedback('삭제 요청을 선택했어요. 실제 데이터는 삭제하지 않아요.')}>삭제 요청</Menu.Item>
          </Menu>
        </div>
        <Button size="small" variant="weak" color="dark" onClick={() => setOpen(true)}>외부 버튼으로 열기</Button>
        <p className="menu-doc-feedback" role="status">{feedback || '메뉴를 열고 동작을 선택해보세요.'}</p>
        <Menu aria-label="비활성 메뉴" disabled trigger={<Button size="small" variant="weak" color="dark">비활성 메뉴<Check size={14} aria-hidden="true" /></Button>}><Menu.Item>실행할 수 없는 동작</Menu.Item></Menu>
      </div>
    </Preview>
    <pre className="menu-doc-code"><code>{`const [open, setOpen] = useState(false);

<Menu open={open} onOpenChange={setOpen}
  aria-label="노트 작업" trigger={<Button>작업</Button>}>
  <Menu.Item disabled>내보내기</Menu.Item>
  <Menu.Separator />
  <Menu.Item tone="critical" onSelect={requestDelete}>
    삭제 요청
  </Menu.Item>
</Menu>`}</code></pre>
    <p className="menu-doc-note">기본은 내부에서 열림을 관리해요. open을 전달하면 onOpenChange에서 부모 상태를 갱신해야 닫힘과 열림이 반영돼요. defaultOpen은 초기 열림에만 사용해요.</p>
  </div>;
}

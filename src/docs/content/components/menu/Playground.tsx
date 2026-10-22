import { useState } from 'react';
import { Bell, Bookmark, ChevronDown, Copy, Ellipsis, Pencil, Share2, Trash2 } from 'lucide-react';
import { Menu } from '../../../../components/menu';
import type { MenuPlacement } from '../../../../components/menu';
import { Button } from '../../../../components/button';
import { IconButton } from '../../../../components/icon-button';
import { Preview } from '../../../components/Preview';

export function Playground() {
  const [kind, setKind] = useState('actions');
  const [placement, setPlacement] = useState<MenuPlacement>('bottom-end');
  const [icons, setIcons] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(true);
  const [notifications, setNotifications] = useState(false);
  const [feedback, setFeedback] = useState('아직 실행한 작업이 없어요.');
  return <div className="menu-doc">
    <Preview title="Menu" caption="더보기 버튼으로 작업과 설정을 열어보세요">
      <div className="menu-doc-playground">
        <article className="menu-doc-card">
          <div className="menu-doc-card-top"><span className="menu-doc-eyebrow">WEDDING NOTE</span>
            <Menu open={open} onOpenChange={setOpen} aria-label={kind === 'actions' ? '노트 작업' : '노트 설정'} placement={placement} disabled={disabled}
              trigger={<IconButton icon={<Ellipsis />} aria-label="노트 더보기" variant="border" />}>
              <Menu.Label>{kind === 'actions' ? '노트 관리' : '노트 설정'}</Menu.Label>
              {kind === 'actions' ? <>
                <Menu.Item prefix={icons ? <Pencil /> : undefined} onSelect={() => setFeedback('노트 수정 작업을 선택했어요.')}>수정하기</Menu.Item>
                <Menu.Item prefix={icons ? <Copy /> : undefined} onSelect={() => setFeedback('노트 복제 작업을 선택했어요.')}>복제하기</Menu.Item>
                <Menu.Item prefix={icons ? <Share2 /> : undefined} onSelect={() => setFeedback('공유 작업을 선택했어요.')}>공유하기</Menu.Item>
                <Menu.Item disabled description="노트를 저장한 뒤 사용할 수 있어요">내보내기</Menu.Item>
                <Menu.Separator />
                <Menu.Item tone="critical" prefix={icons ? <Trash2 /> : undefined} onSelect={() => setFeedback('삭제 작업을 선택했어요. 실제 노트는 삭제되지 않아요.')}>삭제하기</Menu.Item>
              </> : <>
                <Menu.CheckboxItem checked={saved} onCheckedChange={setSaved} prefix={icons ? <Bookmark /> : undefined}>즐겨찾기</Menu.CheckboxItem>
                <Menu.CheckboxItem checked={notifications} onCheckedChange={setNotifications} prefix={icons ? <Bell /> : undefined}>변경 알림 받기</Menu.CheckboxItem>
                <Menu.Separator />
                <Menu.Item onSelect={() => setFeedback('노트 설정을 확인했어요.')}>닫기</Menu.Item>
              </>}
            </Menu>
          </div>
          <h3>우리의 웨딩 체크리스트</h3><p>작은 준비도 하나씩, 함께 기록해요.</p>
          <div className="menu-doc-card-meta"><span>예식 준비</span><span>{saved ? '즐겨찾는 노트' : '일반 노트'}</span></div>
        </article>
        <p className="menu-doc-feedback" role="status">{kind === 'actions' ? feedback : `즐겨찾기 ${saved ? '켜짐' : '꺼짐'} · 변경 알림 ${notifications ? '켜짐' : '꺼짐'}`}</p>
      </div>
    </Preview>
    <div className="menu-doc-controls">
      <label>항목 종류<select aria-label="항목 종류" value={kind} onChange={(event) => { setKind(event.target.value); setOpen(false); }}><option value="actions">동작 메뉴</option><option value="checkbox">체크 메뉴</option></select></label>
      <label>펼침 위치<select aria-label="펼침 위치" value={placement} onChange={(event) => setPlacement(event.target.value as MenuPlacement)}>{(['bottom-start', 'bottom', 'bottom-end', 'top-start', 'top', 'top-end', 'left-start', 'left', 'left-end', 'right-start', 'right', 'right-end'] as const).map((item) => <option key={item}>{item}</option>)}</select></label>
      <label className="menu-doc-check"><input type="checkbox" checked={icons} onChange={(event) => setIcons(event.target.checked)} />아이콘</label>
      <label className="menu-doc-check"><input type="checkbox" checked={disabled} onChange={(event) => { setDisabled(event.target.checked); setOpen(false); }} />비활성화</label>
      <Button variant="weak" color="dark" size="small" onClick={() => setOpen(!open)} disabled={disabled}>{open ? '메뉴 닫기' : '메뉴 열기'}<ChevronDown size={14} aria-hidden="true" /></Button>
    </div>
    <pre className="menu-doc-code"><code>{`<Menu aria-label="노트 ${kind === 'actions' ? '작업' : '설정'}" placement="${placement}"${disabled ? '\n  disabled' : ''}
  trigger={<IconButton icon={<Ellipsis />} aria-label="노트 더보기" />}>
  <Menu.Label>노트 ${kind === 'actions' ? '관리' : '설정'}</Menu.Label>
${kind === 'actions' ? `  <Menu.Item${icons ? ' prefix={<Pencil />}' : ''} onSelect={editNote}>수정하기</Menu.Item>
  <Menu.Item${icons ? ' prefix={<Share2 />}' : ''} onSelect={shareNote}>공유하기</Menu.Item>
  <Menu.Separator />
  <Menu.Item tone="critical" onSelect={requestDelete}>삭제하기</Menu.Item>` : `  <Menu.CheckboxItem checked={saved} onCheckedChange={setSaved}${icons ? '\n    prefix={<Bookmark />}' : ''}>즐겨찾기</Menu.CheckboxItem>
  <Menu.CheckboxItem checked={notifications}
    onCheckedChange={setNotifications}>변경 알림 받기</Menu.CheckboxItem>`}
</Menu>`}</code></pre>
  </div>;
}

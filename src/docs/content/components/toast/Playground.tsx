import { useState } from 'react';
import { Toast } from '../../../../components/toast';
import type { ToastPosition } from '../../../../components/toast';
import { Button } from '../../../../components/button';
import { Preview } from '../../../components/Preview';

export function Playground() {
  const [open, setOpen] = useState(false);
  const [sequence, setSequence] = useState(0);
  const [position, setPosition] = useState<ToastPosition>('bottom');
  const [duration, setDuration] = useState('auto');
  const [icon, setIcon] = useState(true);
  const [action, setAction] = useState(false);
  const [dismissible, setDismissible] = useState(true);
  const [result, setResult] = useState('토스트는 초점을 옮기지 않고 표시돼요.');
  const timing = duration === 'auto' ? undefined : Number(duration);
  const shared = {
    open, text: '관심 있는 웨딩홀을 저장했어요', duration: timing, dismissible,
    leftAddon: icon ? <Toast.Icon /> : undefined,
    onClose: (reason: string) => { setResult(reason === 'timeout' ? '표시 시간이 지나 닫기를 요청했어요.' : reason === 'swipe' ? '스와이프로 닫았어요.' : '닫기 버튼 또는 Escape로 닫았어요.'); setOpen(false); },
  };
  return <div className="toast-doc">
    <Preview title="Toast" caption="버튼을 눌러 화면 상단 또는 하단에서 확인해보세요">
      <div className="toast-doc-preview"><span>OUR WEDDING</span><h3>마음에 드는 순간을 저장해요</h3><p>준비를 이어가면서 짧게 결과를 확인해요.</p>
        <div className="toast-doc-buttons"><Button onClick={() => { setSequence((value) => value + 1); setOpen(true); setResult('토스트를 표시했어요.'); }}>Toast 열기</Button><Button size="medium" variant="weak" color="dark" disabled={!open} onClick={() => { setOpen(false); setResult('외부 상태로 닫았어요.'); }}>수동으로 닫기</Button></div>
        <p className="toast-doc-result" role="status">{result}</p>
      </div>
    </Preview>
    <div className="toast-doc-controls">
      <label>위치<select aria-label="Toast 위치" value={position} onChange={(event) => { setOpen(false); setPosition(event.target.value as ToastPosition); }}><option value="bottom">bottom · 하단</option><option value="top">top · 상단</option></select></label>
      <label>표시 시간<select aria-label="표시 시간" value={duration} onChange={(event) => setDuration(event.target.value)}><option value="auto">기본 · 3초 / 액션 5초</option><option value="1500">1.5초</option><option value="6000">6초</option><option value="0">자동 닫기 없음</option></select></label>
      <label className="toast-doc-check"><input type="checkbox" checked={icon} onChange={(event) => setIcon(event.target.checked)} />아이콘</label>
      <label className="toast-doc-check"><input type="checkbox" checked={action} disabled={position === 'top'} onChange={(event) => setAction(event.target.checked)} />하단 액션</label>
      <label className="toast-doc-check"><input type="checkbox" checked={dismissible} onChange={(event) => setDismissible(event.target.checked)} />닫기 버튼</label>
    </div>
    {position === 'top' ? <Toast key={sequence} {...shared} position="top" /> : <Toast key={sequence} {...shared} position="bottom"
      button={action ? <Toast.Button onClick={() => { setOpen(false); setResult('저장을 되돌렸어요. 실제 데이터는 변경하지 않아요.'); }}>되돌리기</Toast.Button> : undefined} />}
    <pre className="toast-doc-code"><code>{`<Toast open={open} position="${position}"
  text="관심 있는 웨딩홀을 저장했어요"
  onClose={() => setOpen(false)}${icon ? '\n  leftAddon={<Toast.Icon />}' : ''}${position === 'bottom' && action ? '\n  button={<Toast.Button onClick={undo}>되돌리기</Toast.Button>}' : ''}${timing !== undefined ? `\n  duration={${timing}}` : ''}${dismissible ? '\n  dismissible' : ''}
/>`}</code></pre>
  </div>;
}

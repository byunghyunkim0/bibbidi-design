import { useId, useState } from 'react';
import { HelpCircle, SlidersHorizontal } from 'lucide-react';
import { Popover, type PopoverPlacement } from '../../../../components/popover';
import { Button } from '../../../../components/button';
import { Switch } from '../../../../components/switch';
import { Preview } from '../../../components/Preview';

export const placements: PopoverPlacement[] = ['top', 'top-start', 'top-end', 'bottom', 'bottom-start', 'bottom-end', 'left', 'left-start', 'left-end', 'right', 'right-start', 'right-end'];

export function Playground() {
  const notificationId = useId();
  const [kind, setKind] = useState('info');
  const [placement, setPlacement] = useState<PopoverPlacement>('bottom');
  const [width, setWidth] = useState(320);
  const [disabled, setDisabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [feedback, setFeedback] = useState('');
  const settings = kind === 'settings';

  return <div className="popover-doc">
    <Preview title="Popover" caption="버튼을 눌러 설명이나 설정을 펼쳐보세요" status={open ? 'Open' : 'Closed'}>
      <div className="popover-doc-playground">
        <article className="popover-doc-card">
          <span className="popover-doc-eyebrow">WEDDING BUDGET</span>
          <h3>함께 준비하는 예산</h3><p>항목별로 예상 비용과 결제 금액을 확인해요.</p>
          <div className="popover-doc-card-total"><span>남은 예산</span><strong>8,500,000원</strong></div>
          <Popover open={open} onOpenChange={setOpen} placement={placement} width={width} disabled={disabled}
            title={settings ? '예산 알림 설정' : '남은 예산은 어떻게 계산하나요?'}
            description={settings ? '예산이 변경될 때 알림을 받을 수 있어요.' : '전체 예산에서 결제가 완료된 금액을 제외한 값이에요.'}
            trigger={<Button size="medium" variant="weak" color="dark">{settings ? <SlidersHorizontal size={16} aria-hidden="true" /> : <HelpCircle size={16} aria-hidden="true" />}{settings ? '예산 알림 설정' : '예산 계산 안내'}</Button>}
            footer={<Popover.Close size="small" onClick={() => setFeedback(settings ? `변경 알림을 ${notifications ? '켜짐' : '꺼짐'}으로 확인했어요.` : '예산 계산 안내를 확인했어요.')}>{settings ? '완료' : '확인했어요'}</Popover.Close>}>
            {settings ? <div className="popover-doc-setting"><span id={notificationId}>변경 알림 받기</span><Switch aria-labelledby={notificationId} checked={notifications} onChange={(_, checked) => setNotifications(checked)} /></div>
              : <p className="popover-doc-panel-note">아직 결제하지 않은 예약금은 차감하지 않아요. 계약한 항목의 결제 상태를 함께 확인하세요.</p>}
          </Popover>
        </article>
        <p className="popover-doc-feedback" role="status">{feedback || '바깥 영역을 누르거나 Escape로 닫을 수 있어요.'}</p>
      </div>
    </Preview>
    <div className="popover-doc-controls">
      <label>콘텐츠<select aria-label="콘텐츠" value={kind} onChange={(event) => { setKind(event.target.value); setOpen(false); }}><option value="info">보충 설명</option><option value="settings">간단한 설정</option></select></label>
      <label>펼침 위치<select aria-label="펼침 위치" value={placement} onChange={(event) => setPlacement(event.target.value as PopoverPlacement)}>{placements.map((item) => <option key={item}>{item}</option>)}</select></label>
      <label>너비<select aria-label="너비" value={width} onChange={(event) => setWidth(Number(event.target.value))}>{[240, 320, 400].map((value) => <option key={value} value={value}>{value}px</option>)}</select></label>
      <label><input type="checkbox" checked={disabled} onChange={(event) => { setDisabled(event.target.checked); setOpen(false); }} />비활성화</label>
    </div>
    <pre className="popover-doc-code"><code>{`<Popover
  title="${settings ? '예산 알림 설정' : '남은 예산은 어떻게 계산하나요?'}"
  description="${settings ? '예산이 변경될 때 알림을 받을 수 있어요.' : '전체 예산에서 결제가 완료된 금액을 제외한 값이에요.'}"
  placement="${placement}" width={${width}}${disabled ? '\n  disabled' : ''}
  trigger={<Button size="medium">${settings ? '예산 알림 설정' : '예산 계산 안내'}</Button>}
  footer={<Popover.Close size="small">${settings ? '완료' : '확인했어요'}</Popover.Close>}
>
${settings ? '  <Switch aria-label="변경 알림 받기" checked={notifications}\n    onChange={(_, checked) => setNotifications(checked)} />' : '  <p>아직 결제하지 않은 예약금은 차감하지 않아요.</p>'}
</Popover>`}</code></pre>
  </div>;
}

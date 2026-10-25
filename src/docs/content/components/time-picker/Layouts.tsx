import { useState } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Clock3 } from 'lucide-react';
import { TimePicker } from '../../../../components/time-picker';
import { Popover } from '../../../../components/popover';
import { BottomSheet } from '../../../../components/bottom-sheet';
import { Button } from '../../../../components/button';

function TimeField({ onClick, children, ...props }: ComponentPropsWithRef<'button'>) {
  return <button {...props} type="button" className="time-picker-doc-trigger" onClick={onClick}><Clock3 size={18} aria-hidden="true" /><span>{children}</span></button>;
}

export function Layouts() {
  const [popover, setPopover] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [value, setValue] = useState('14:30');
  const [draft, setDraft] = useState(value);
  const openPopover = (open: boolean) => { if (open) setDraft(value); setPopover(open); };
  const openSheet = () => { setDraft(value); setSheet(true); };
  return <div className="time-picker-doc time-picker-doc-stack">
    <p className="time-picker-doc-intro">시간 선택이 주된 작업이면 화면 안에 바로 펼쳐요. 폼의 한 항목이라면 데스크톱은 Popover, 모바일은 Bottom Sheet와 조합하세요. 두 패널에서는 임시 선택값을 두고 확인할 때만 저장해요.</p>
    <div className="time-picker-doc-cards">
      <article><span className="time-picker-doc-tag">INLINE</span><h3>화면 안에서 선택</h3><p>위 미리보기처럼 배치해요. 휠의 변경을 즉시 반영하고, 다음 단계 진행은 화면의 버튼이 담당해요.</p></article>
      <article><span className="time-picker-doc-tag">POPOVER</span><h3>필드 옆에서 선택</h3><p>필드 가까이에 띄워 맥락을 유지해요. 확인 전 닫으면 기존 시간을 유지해요.</p><Popover open={popover} onOpenChange={openPopover} title="상담 시간" width={320} trigger={<TimeField aria-label={`Popover로 상담 시간 선택, ${value}`}>{value}</TimeField>}
        footer={<Button display="block" onClick={() => { setValue(draft); setPopover(false); }}>시간 확인</Button>}>
        <TimePicker value={draft} onChange={setDraft} aria-label="상담 시간 임시 선택" />
      </Popover></article>
      <article><span className="time-picker-doc-tag">BOTTOM SHEET</span><h3>하단에서 선택</h3><p>모바일 폼에서 넉넉한 선택 영역을 제공해요. 확인 버튼으로 선택을 마쳐요.</p><TimeField aria-haspopup="dialog" aria-expanded={sheet} onClick={openSheet}>시간 선택 · {value}</TimeField></article>
    </div>
    <p className="time-picker-doc-value" role="status"><span>패널 예제에서 확정한 시간</span><strong>{value}</strong></p>
    <BottomSheet open={sheet} onClose={() => setSheet(false)} header={<BottomSheet.Header>상담 시간</BottomSheet.Header>}
      headerDescription={<BottomSheet.HeaderDescription>방문할 시간을 5분 단위로 선택하세요.</BottomSheet.HeaderDescription>}
      cta={<BottomSheet.CTA onClick={() => { setValue(draft); setSheet(false); }}>시간 확인</BottomSheet.CTA>}>
      {sheet && <TimePicker value={draft} onChange={setDraft} aria-label="상담 시간 임시 선택" />}
    </BottomSheet>
    <pre className="time-picker-doc-code"><code>{`const [time, setTime] = useState('14:30');
const [draft, setDraft] = useState(time);
const [open, setOpen] = useState(false);

<Button onClick={() => { setDraft(time); setOpen(true); }}>
  시간 선택 · {time}
</Button>
<BottomSheet
  open={open}
  onClose={() => setOpen(false)}
  header={<BottomSheet.Header>상담 시간</BottomSheet.Header>}
  cta={<BottomSheet.CTA onClick={() => {
    setTime(draft); setOpen(false);
  }}>시간 확인</BottomSheet.CTA>}
>
  {open && <TimePicker value={draft} onChange={setDraft}
    aria-label="상담 시간 임시 선택" />}
</BottomSheet>`}</code></pre>
    <p className="time-picker-doc-note">TimePicker는 Inline 휠이에요. layout 속성 대신 기존 <a href="#/popover">Popover</a>와 <a href="#/bottom-sheet">Bottom Sheet</a>의 열기·닫기·초점 복귀를 재사용해요. 패널을 다시 열 때는 마지막 확정값에서 선택을 시작해요.</p>
  </div>;
}

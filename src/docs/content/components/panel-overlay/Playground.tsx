import { useId, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { Panel } from '../../../../components/panel';
import { PanelOverlay, type PanelOverlayPlacement } from '../../../../components/panel-overlay';
import { Button } from '../../../../components/button';
import { IconButton } from '../../../../components/icon-button';
import { TextField } from '../../../../components/text-field';
import { TopNavigation } from '../../../../components/top-navigation';
import { ConfirmDialog } from '../../../../components/dialog';
import { BottomSheet } from '../../../../components/bottom-sheet';
import { DatePicker } from '../../../../components/date-picker';
import { Preview } from '../../../components/Preview';

export function Playground() {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<PanelOverlayPlacement>('side');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [dateOpen, setDateOpen] = useState(false);
  const [discard, setDiscard] = useState(false);
  const [feedback, setFeedback] = useState('');
  const trigger = useRef<HTMLButtonElement>(null);
  const titleInput = useRef<HTMLInputElement>(null);
  const dateTrigger = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const placementId = useId();
  const requestClose = () => {
    if (title || date) setDiscard(true);
    else setOpen(false);
  };
  const close = () => { setDiscard(false); setOpen(false); };
  return <div className="panel-doc">
    <Preview title="Panel Overlay" caption="입력·표시 전환·취소 확인·날짜 선택을 확인해보세요">
      <div className="panel-doc-stage">
        <Button ref={trigger} onClick={() => setOpen(true)}>일정 작성 패널 열기</Button>
      </div>
    </Preview>
    <p>패널 안에서 우측·전체 화면 표시를 바꿔도 입력값이 유지돼요. 내용을 입력하고 닫으면 취소 확인창을 표시해요. 날짜 선택기는 별도의 BottomSheet로 열려요.</p>
    <p role="status">{feedback || '저장은 예제의 입력값만 반영해요.'}</p>
    <PanelOverlay open={open} onClose={requestClose} placement={placement} aria-labelledby={titleId}
      initialFocusRef={titleInput} returnFocusRef={trigger} closeOnEscape={!discard && !dateOpen} closeOnDimmerClick={!discard && !dateOpen}>
      <form className="panel-doc-form" onSubmit={event => {
        event.preventDefault(); setFeedback(`${title || '새 일정'}${date ? ` · ${date}` : ''} 내용을 확인했어요.`); setOpen(false);
      }}>
        <Panel header={placement === 'fullscreen' ? <TopNavigation title={<span id={titleId}>일정 추가</span>} headingLevel={2} sticky={false} safeArea divider
          leading={<TopNavigation.CloseButton aria-label="일정 작성 닫기" onClick={requestClose} />} /> :
          <Panel.Header title="일정 추가" titleId={titleId} subtitle="웨딩홀 방문"
            actions={<IconButton icon={<X />} aria-label="일정 작성 닫기" onClick={requestClose} />} />}
          footer={<><Button color="dark" variant="weak" onClick={requestClose}>취소</Button><Button type="submit">저장</Button></>}>
          <div className="panel-doc-fields">
            <TextField label="일정 제목" labelOption="sustain" placeholder="제목을 입력하세요" ref={titleInput} value={title} onChange={event => setTitle(event.target.value)} />
            <TextField.Button label="날짜" labelOption="sustain" placeholder="날짜 선택" ref={dateTrigger} value={date}
              aria-haspopup="dialog" aria-expanded={dateOpen} onClick={() => setDateOpen(true)} />
            <div className="panel-doc-layer-controls"><label htmlFor={placementId}>표시 방식</label>
              <select id={placementId} value={placement} onChange={event => setPlacement(event.target.value as PanelOverlayPlacement)}>
                <option value="side">우측 패널</option><option value="fullscreen">전체 화면</option>
              </select>
            </div>
          </div>
        </Panel>
      </form>
      <ConfirmDialog open={discard} onClose={() => setDiscard(false)} title={<ConfirmDialog.Title>작성을 취소할까요?</ConfirmDialog.Title>}
        description={<ConfirmDialog.Description>입력한 일정 내용이 저장되지 않아요.</ConfirmDialog.Description>}
        cancelButton={<ConfirmDialog.CancelButton onClick={() => setDiscard(false)}>계속 작성</ConfirmDialog.CancelButton>}
        confirmButton={<ConfirmDialog.ConfirmButton color="danger" onClick={() => { setTitle(''); setDate(''); close(); }}>작성 취소</ConfirmDialog.ConfirmButton>} />
      <BottomSheet open={dateOpen} onClose={() => setDateOpen(false)} onExited={() => dateTrigger.current?.focus({ preventScroll: true })}
        header={<BottomSheet.Header>날짜 선택</BottomSheet.Header>}
        cta={<BottomSheet.CTA onClick={() => setDateOpen(false)}>확인</BottomSheet.CTA>}>
        <DatePicker aria-label="일정 날짜" value={date} onChange={setDate} />
      </BottomSheet>
    </PanelOverlay>
  </div>;
}

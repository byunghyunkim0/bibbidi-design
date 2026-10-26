import { useState } from 'react';
import { Preview } from '../../../components/Preview';
import { BottomSheet } from '../../../../components/bottom-sheet';
import { Button } from '../../../../components/button';

export function Playground() {
  const [open, setOpen] = useState(false);
  const [variant, setVariant] = useState('single');
  const [description, setDescription] = useState(true);
  const [long, setLong] = useState(false);
  const [draggable, setDraggable] = useState(true);
  const [handleOnly, setHandleOnly] = useState(false);
  const [selected, setSelected] = useState('방문 상담');
  const [message, setMessage] = useState('');
  const close = () => setOpen(false);
  const confirm = () => { setMessage(variant === 'select' ? `${selected}을 선택했어요.` : '일정을 확인했어요.'); close(); };
  return <div className="bottom-sheet-doc">
    <Preview title="BottomSheet" caption="버튼을 눌러 실제 화면 하단에 시트를 열어보세요">
      <div className="bottom-sheet-doc-preview"><h3>다음 준비를 함께해요</h3><p>화면을 벗어나지 않고 상담 내용을 확인하세요.</p><Button onClick={() => setOpen(true)}>Bottom Sheet 열기</Button><span role="status">{message}</span></div>
    </Preview>
    <div className="bottom-sheet-doc-controls">
      <label>구성<select value={variant} onChange={(e) => setVariant(e.target.value)}><option value="single">단일 CTA</option><option value="double">이중 CTA</option><option value="select">선택 목록</option><option value="basic">본문만</option></select></label>
      <label><input type="checkbox" checked={description} onChange={(e) => setDescription(e.target.checked)} />부제목</label>
      <label><input type="checkbox" checked={long} onChange={(e) => setLong(e.target.checked)} />긴 본문</label>
      <label><input type="checkbox" checked={draggable} onChange={(e) => setDraggable(e.target.checked)} />드래그 닫기</label>
      <label><input type="checkbox" checked={handleOnly} onChange={(e) => setHandleOnly(e.target.checked)} />핸들에서만 드래그</label>
    </div>
    <BottomSheet draggable={draggable} disableChildrenDragging={handleOnly} open={open} onClose={close} header={<BottomSheet.Header>{variant === 'select' ? '상담 방식을 선택하세요' : '상담 일정을 확인하세요'}</BottomSheet.Header>}
      headerDescription={description ? <BottomSheet.HeaderDescription>두 분에게 맞는 준비를 시작해보세요.</BottomSheet.HeaderDescription> : undefined}
      cta={variant === 'basic' ? undefined : variant === 'double' ? <BottomSheet.DoubleCTA leftButton={<Button color="dark" variant="weak" onClick={close}>취소</Button>} rightButton={<Button onClick={confirm}>확인</Button>} /> : <BottomSheet.CTA onClick={confirm}>확인</BottomSheet.CTA>}>
      {variant === 'select' ? <BottomSheet.Select aria-label="상담 방식" value={selected} onChange={setSelected} options={[{ name: '방문 상담', value: '방문 상담' }, { name: '전화 상담', value: '전화 상담' }, { name: '영상 상담 · 준비 중', value: '영상 상담', disabled: true }]} /> : <p className="bottom-sheet-doc-body-text">예약한 시간에 담당자가 상담을 도와드려요. 궁금한 내용을 미리 준비하면 더 알찬 상담을 할 수 있어요.</p>}
      {long && Array.from({ length: 12 }, (_, i) => <p className="bottom-sheet-doc-body-text" key={i}>{i + 1}. 상담 전에 원하는 날짜와 장소를 정리해보세요. 본문이 길어지면 이 영역을 스크롤할 수 있고, 하단 버튼은 같은 자리에 남아 있어요.</p>)}
    </BottomSheet>
  </div>;
}

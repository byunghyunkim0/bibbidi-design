import { useState } from 'react';
import { BottomSheet } from '../../../../components/bottom-sheet';
import { Button } from '../../../../components/button';
import { TextField } from '../../../../components/text-field';

export function Behavior() {
  const [open, setOpen] = useState(false);
  const [memo, setMemo] = useState('');
  return <div className="bottom-sheet-doc">
    <p>상단에 X 닫기 버튼을 두지 않아요. 핸들·제목·설명·본문의 빈 영역을 잡고 아래로 충분히 끌면 닫고, 짧게 끌거나 포인터가 취소되면 제자리로 돌아와요. 핸들은 단순 클릭으로 닫히지 않아요. 키보드로 핸들에 초점을 두고 Enter·Space를 누르거나 보조 기술로 실행하면 닫을 수 있어요. 스크롤 본문은 맨 위에서 아래로 끌기 시작할 때 시트가 따라와요. 이미 스크롤된 본문은 본문 스크롤을 우선하고, 해당 제스처 도중에는 시트 드래그로 전환하지 않아요. 버튼·입력창·선택 목록·달력·시간 휠에서 시작한 동작은 각 컴포넌트가 처리해요.</p>
    <p>텍스트 입력이 있으면 hasTextField를 켜세요. 브라우저가 제공하는 Visual Viewport의 높이와 위치를 따라 키보드 위에 패널을 배치해요. 본문은 스크롤하고 제목과 CTA는 같은 패널 안에 남아요. 브라우저·WebView의 키보드 동작은 대상 기기에서도 확인하세요.</p>
    <Button size="medium" onClick={() => setOpen(true)}>키보드 대응 예제 열기</Button>
    <BottomSheet open={open} onClose={() => setOpen(false)} hasTextField
      header={<BottomSheet.Header>상담 요청을 남겨요</BottomSheet.Header>}
      headerDescription={<BottomSheet.HeaderDescription>제목이나 빈 영역을 아래로 끌어 돌아갈 수 있어요.</BottomSheet.HeaderDescription>}
      cta={<BottomSheet.CTA onClick={() => setOpen(false)}>확인</BottomSheet.CTA>}>
      <TextField label="요청 사항" labelOption="sustain" value={memo} onChange={(event) => setMemo(event.target.value)} placeholder="상담 전에 알려주세요" />
    </BottomSheet>
    <pre className="bottom-sheet-doc-code"><code>{`<BottomSheet
  open={open}
  onClose={() => setOpen(false)}
  draggable
  hasTextField
  maxHeight={600}
  header={<BottomSheet.Header>상담 요청</BottomSheet.Header>}
  cta={<BottomSheet.CTA onClick={confirm}>확인</BottomSheet.CTA>}
>
  <TextField label="요청 사항" />
</BottomSheet>`}</code></pre>
    <p>핸들에서만 닫으려면 disableChildrenDragging을 켜세요. 사용자 정의 조작 영역은 data-bottom-sheet-no-drag 속성으로 드래그에서 제외할 수 있어요. 모든 드래그가 필요 없으면 draggable을 false로 지정해요. 이 경우에도 배경·Escape 또는 CTA의 취소 동작으로 돌아갈 수 있게 구성하세요. maxHeight는 화면 높이보다 커도 사용 가능한 표시 영역 안으로 제한돼요. animation을 false로 주거나 운영체제의 모션 줄이기가 켜져 있으면 슬라이드 애니메이션을 생략해요.</p>
  </div>;
}

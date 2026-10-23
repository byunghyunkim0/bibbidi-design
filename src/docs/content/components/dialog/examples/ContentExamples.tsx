import { useState } from 'react';
import { AlertDialog, ConfirmDialog } from '../../../../../components/dialog';
import { Button } from '../../../../../components/button';

export function ContentExamples() {
  const [example, setExample] = useState<string | null>(null);
  const close = () => setExample(null);
  return <><div className="dialog-doc-buttons">
    <Button size="medium" color="dark" variant="weak" onClick={() => setExample('title')}>긴 제목 보기</Button>
    <Button size="medium" color="dark" variant="weak" onClick={() => setExample('description')}>긴 설명 보기</Button>
    <Button size="medium" color="dark" variant="weak" onClick={() => setExample('buttons')}>긴 버튼 보기</Button>
    <Button size="medium" color="dark" variant="weak" onClick={() => setExample('simple')}>설명 없이 보기</Button>
  </div>
    <AlertDialog open={example === 'title' || example === 'description' || example === 'simple'} onClose={close}
      title={<AlertDialog.Title>{example === 'title' ? '두 분이 원하는 날짜와 장소에 맞는 상담을 준비하기 위해 접수한 내용을 담당자가 확인하고 있어요' : example === 'simple' ? '상담 내용을 저장했어요' : '상담 전에 확인해주세요'}</AlertDialog.Title>}
      description={example === 'simple' ? undefined : <AlertDialog.Description>{example === 'description' ? Array.from({ length: 24 }, (_, i) => `${i + 1}. 희망 날짜와 지역, 예상 인원을 미리 정리해주세요. 함께 준비할 내용을 상담에서 안내해드릴게요.`).join('\n\n') : '담당자가 확인한 뒤 순서대로 연락드릴게요.'}</AlertDialog.Description>}
      alertButton={<AlertDialog.AlertButton onClick={close}>확인</AlertDialog.AlertButton>} />
    <ConfirmDialog open={example === 'buttons'} onClose={close} title={<ConfirmDialog.Title>작성한 상담 내용을 전달할까요?</ConfirmDialog.Title>}
      description={<ConfirmDialog.Description>버튼 문구가 길어지면 각 버튼을 한 줄씩 배치해요.</ConfirmDialog.Description>}
      cancelButton={<ConfirmDialog.CancelButton onClick={close}>아직 더 작성할 내용이 있어요</ConfirmDialog.CancelButton>}
      confirmButton={<ConfirmDialog.ConfirmButton onClick={close}>이 내용으로 상담을 요청할게요</ConfirmDialog.ConfirmButton>} />
  </>;
}

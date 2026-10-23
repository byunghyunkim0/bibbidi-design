import { useState } from 'react';
import { Toast } from '../../../../../components/toast';
import { Button } from '../../../../../components/button';
export function ContentExamples() {
  const [kind, setKind] = useState<string | null>(null);
  const [sequence, setSequence] = useState(0);
  const show = (next: string) => { setSequence((value) => value + 1); setKind(next); };
  const text = kind === 'warning' ? '저장하지 못했어요. 잠시 후 다시 시도해주세요.' : kind === 'long' ? '선택한 웨딩홀을 관심 목록에 저장했어요. 언제든 목록에서 다시 확인하고 두 분에게 맞는 공간을 비교할 수 있어요.' : '상담 메모를 저장했어요';
  return <><div className="toast-doc-buttons"><Button size="medium" variant="weak" color="dark" onClick={() => show('plain')}>메시지만 보기</Button><Button size="medium" variant="weak" color="dark" onClick={() => show('success')}>성공 아이콘 보기</Button><Button size="medium" variant="weak" color="dark" onClick={() => show('warning')}>안내 아이콘 보기</Button><Button size="medium" variant="weak" color="dark" onClick={() => show('long')}>긴 메시지 보기</Button></div>
    <Toast key={sequence} open={kind !== null} position="bottom" text={text} duration={6000} dismissible onClose={() => setKind(null)}
      leftAddon={kind === 'success' ? <Toast.Icon /> : kind === 'warning' ? <Toast.Icon kind="warning" /> : undefined} />
  </>;
}

import { useState } from 'react';
import { Toast } from '../../../../../components/toast';
import { Button } from '../../../../../components/button';
export function PlacementExample() {
  const [position, setPosition] = useState<'top' | 'bottom' | null>(null);
  const [cta, setCta] = useState(false);
  const [sequence, setSequence] = useState(0);
  const show = (next: 'top' | 'bottom', withCTA = false) => { setSequence((value) => value + 1); setPosition(next); setCta(withCTA); };
  const close = () => { setPosition(null); setCta(false); };
  return <><div className="toast-doc-buttons"><Button size="medium" color="dark" variant="weak" onClick={() => show('top')}>상단에 표시</Button><Button size="medium" color="dark" variant="weak" onClick={() => show('bottom')}>하단에 표시</Button><Button size="medium" color="dark" variant="weak" onClick={() => show('bottom', true)}>고정 CTA 위에 표시</Button></div>
    {cta && <div className="toast-doc-fixed-cta"><Button display="block" onClick={close}>다음 준비 계속하기</Button></div>}
    {position === 'top' ? <Toast key={sequence} open text="새로운 상담 안내가 있어요" position="top" topOffset={80} duration={5000} dismissible onClose={close} /> : <Toast key={sequence} open={position === 'bottom'} text={cta ? '하단 버튼 위에 표시했어요' : '관심 목록에 저장했어요'} position="bottom" bottomOffset={cta ? 100 : 20} duration={5000} dismissible onClose={close} onExited={() => setCta(false)} />}
  </>;
}

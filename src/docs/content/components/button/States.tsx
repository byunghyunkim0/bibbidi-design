import { useEffect, useRef, useState } from 'react';
import { Button } from '../../../../components/button';

export function States() {
  const [loading, setLoading] = useState(false);
  const [complete, setComplete] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function save() {
    setLoading(true);
    setComplete(false);
    timer.current = setTimeout(() => { setLoading(false); setComplete(true); }, 1800);
  }

  return (
    <div className="button-doc">
      <p className="button-doc-intro">로딩 중에는 문구와 너비를 유지하고 점 세 개로 진행 상태를 보여줘요. 다시 실행되지 않도록 클릭을 막되 키보드 초점은 유지해요. <code>disabled</code>는 초점과 실행을 모두 막아요.</p>
      <div className="button-doc-state-grid">
        <div><Button size="large" loading>저장하기</Button><span>로딩</span></div>
        <div><Button size="large" disabled>저장하기</Button><span>비활성화</span></div>
        <div><Button size="large" loading disabled>저장하기</Button><span>로딩 + 비활성화</span></div>
      </div>
      <div className="button-doc-try">
        <div><strong>로딩 동작 확인하기</strong><p role="status">{loading ? '저장하고 있어요…' : complete ? '저장했어요. 다시 눌러볼 수 있어요.' : '버튼을 누르면 잠시 후 저장이 끝나요.'}</p></div>
        <Button size="medium" loading={loading} onClick={save}>저장하기</Button>
      </div>
    </div>
  );
}

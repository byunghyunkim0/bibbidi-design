import { useState } from 'react';
import { Heart, RefreshCw, Trash2 } from 'lucide-react';
import { IconButton } from '../../../../components/icon-button';
export function States() {
  const [saved, setSaved] = useState(false);
  const [count, setCount] = useState(0);
  return <div className="icon-button-doc">
    <p className="icon-button-doc-intro">토글은 aria-pressed로 선택 상태를 전달해요. loading과 aria-disabled는 초점을 유지하면서 실행을 막고, disabled는 Tab 순서에서도 제외해요.</p>
    <div className="icon-button-doc-cards">
      <article><h3>선택 토글</h3><IconButton icon={<Heart fill={saved ? 'currentColor' : 'none'} />} aria-label="즐겨찾기" aria-pressed={saved} variant="fill" bgColor={saved ? 'var(--color-bg-brand-solid)' : 'var(--color-bg-neutral-weak)'} onClick={() => setSaved((v) => !v)} /><p role="status">{saved ? '즐겨찾기에 저장했어요' : '즐겨찾기에 저장하지 않았어요'}</p></article>
      <article><h3>로딩</h3><IconButton icon={<RefreshCw />} aria-label="목록 새로고침 중" loading variant="border" onClick={() => setCount((v) => v + 1)} /><p>진행 중에는 재실행을 막아요.</p></article>
      <article><h3>비활성화</h3><div className="icon-button-doc-row"><IconButton icon={<Trash2 />} aria-label="삭제 불가" disabled variant="fill" onClick={() => setCount((v) => v + 1)} /><IconButton icon={<Trash2 />} aria-label="삭제 권한 없음" aria-disabled="true" variant="border" onClick={() => setCount((v) => v + 1)} /></div><p>disabled / aria-disabled</p></article>
    </div>
    <span className="icon-button-doc-note" role="status">차단된 버튼 실행 횟수: {count}</span>
    <pre className="icon-button-doc-code"><code>{`<IconButton
  icon={<Heart fill={saved ? 'currentColor' : 'none'} />}
  aria-label="즐겨찾기"
  aria-pressed={saved}
  onClick={() => setSaved(!saved)}
/>`}</code></pre>
  </div>;
}

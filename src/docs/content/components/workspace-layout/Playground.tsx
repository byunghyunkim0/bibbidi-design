import { useEffect, useRef, useState } from 'react';
import { Preview } from '../../../components/Preview';

export function Playground() {
  const [width, setWidth] = useState(1280);
  const [available, setAvailable] = useState(640);
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setAvailable(entry.contentRect.width));
    observer.observe(stage.current!);
    return () => observer.disconnect();
  }, []);
  const scale = Math.min(1, available / width);
  return <div className="workspace-layout-doc workspace-layout-doc-stack">
    <Preview title="Workspace Layout" caption="실제 컴포넌트로 구성한 체크리스트·캘린더 예제">
      <div className="workspace-layout-doc-stage" ref={stage}>
        <div style={{ height: 680 * scale }}>
          <iframe title="체크리스트와 캘린더 레이아웃 미리보기" src="./workspace-preview.html" lang="ko"
            style={{ width, height: 680, transform: `scale(${scale})` }} />
        </div>
      </div>
    </Preview>
    <label className="workspace-layout-doc-width">뷰포트 너비 <output>{width}px</output>
      <input type="range" min="320" max="1600" step="1" value={width} onChange={(event) => setWidth(Number(event.target.value))} />
    </label>
    <p>미리보기는 문서 너비에 맞춰 축소돼요. 화면과 카테고리 유무를 바꾸고 항목을 선택해보세요. 상세에 메모를 입력한 뒤 너비를 바꿔도 입력이 유지돼요. <a href="./workspace-preview.html" target="_blank" rel="noreferrer">새 창에서 실제 크기로 보기 ↗</a></p>
  </div>;
}

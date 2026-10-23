import { useState } from 'react';
import { PageContainer } from '../../../../components/page-container';
import type { PageContainerWidth } from '../../../../components/page-container';
import { tokenValue } from '../../../lib/token-values';
import { Preview } from '../../../components/Preview';

export function Playground() {
  const [width, setWidth] = useState<PageContainerWidth>('focus');
  return <div className="page-container-doc">
    <Preview title="Page Container" caption="컨테이너는 현재 미리보기 영역의 너비 안에서 배치돼요">
      <div className="page-container-doc-stage">
        <PageContainer width={width} className="page-container-doc-sample">
          <strong>{width}</strong><span>최대 {tokenValue(`--layout-width-${width}`)}</span>
          <p>내용은 가운데 모으고, 화면 가장자리에는 여백을 남겨요.</p>
        </PageContainer>
      </div>
    </Preview>
    <div className="page-container-doc-control"><label htmlFor="page-container-preview-width">최대 너비</label>
      <select id="page-container-preview-width" value={width} onChange={(event) => setWidth(event.target.value as PageContainerWidth)}>
        {(['content', 'wide', 'focus', 'auth'] as const).map((value) => <option key={value}>{value}</option>)}
      </select>
    </div>
    <pre className="page-container-doc-code"><code>{`<PageContainer width="${width}">\n  {children}\n</PageContainer>`}</code></pre>
  </div>;
}

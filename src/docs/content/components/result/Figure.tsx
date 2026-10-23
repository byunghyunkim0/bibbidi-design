import { Heart } from 'lucide-react';
import { Result } from '../../../../components/result';
import { Preview } from '../../../components/Preview';
import { ResultFigure } from './examples';

export function Figure() {
  return <div className="result-doc">
    <p className="result-doc-intro"><code>figure</code>에는 아이콘, 이미지, 일러스트를 넣을 수 있어요. 상태의 의미는 제목과 설명만으로도 이해할 수 있게 쓰고, 시각 요소는 메시지를 보조해요.</p>
    <Preview title="Figure" caption="단순한 아이콘과 배경을 더한 시각 요소">
      <div className="result-doc-grid">
        <Result headingLevel={3} figure={<Heart size={60} strokeWidth={1.5} />} title="마음에 드는 공간을 모아보세요" description="찜한 공간은 언제든 다시 확인할 수 있어요." />
        <Result headingLevel={3} figure={<ResultFigure scenario="empty" />} title="마음에 드는 공간을 모아보세요" description="찜한 공간은 언제든 다시 확인할 수 있어요." />
      </div>
    </Preview>
    <pre className="result-doc-code"><code>{`<Result
  figure={<Heart size={60} />}
  title="마음에 드는 공간을 모아보세요"
  description="찜한 공간은 언제든 다시 확인할 수 있어요."
/>

// 이미지의 크기를 지정해 로딩 중에도 자리를 유지해요.
<Result
  figure={<img src="/images/saved-venues.png" width={80} height={80} alt="" />}
  title="찜한 공간을 함께 비교해보세요"
/>`}</code></pre>
    <p className="result-doc-note">이미지 경로는 사용처에서 제공하는 예시예요. figure 전체는 aria-hidden과 inert로 읽기·초점 대상에서 제외해요. 링크나 버튼을 넣지 마세요. 꼭 전달해야 할 정보는 제목이나 설명에 적고, 애니메이션을 넣는다면 동작 줄이기 설정을 반영하세요.</p>
  </div>;
}

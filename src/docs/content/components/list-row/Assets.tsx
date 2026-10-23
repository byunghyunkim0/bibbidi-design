import { CalendarDays, Flower2 } from 'lucide-react';
import { ListRow } from '../../../../components/list-row';

const shapes = ['original', 'squircle', 'card', 'square', 'circle'] as const;
const sizes = ['xsmall', 'small', 'medium'] as const;

export function Assets() {
  return <div className="list-row-doc list-row-doc-stack">
    <p className="list-row-doc-intro">Asset은 에셋의 크기와 배경 틀을 맞춰줘요. 아이콘은 단순한 분류에, 이미지는 항목 식별에, 짧은 텍스트는 날짜나 순서에 사용해요. 같은 목록에서는 한 가지 형태를 기본으로 선택하세요.</p>
    <div className="list-row-doc-comparison">
      <div><h3 className="list-row-doc-label">형태 · shape</h3><div className="list-row-doc-surface">
        {shapes.map((shape, index) => <ListRow key={shape} border={index ? 'indented' : 'none'} left={<ListRow.Asset shape={shape} aria-hidden="true"><Flower2 size={22} /></ListRow.Asset>} contents={<ListRow.Texts top={shape} />} />)}
      </div></div>
      <div className="list-row-doc-stack"><div><h3 className="list-row-doc-label">크기 · size</h3><div className="list-row-doc-surface">
        {sizes.map((size, index) => <ListRow key={size} border={index ? 'indented' : 'none'} left={<ListRow.Asset size={size} aria-hidden="true"><CalendarDays size={22} /></ListRow.Asset>} contents={<ListRow.Texts top={size} />} />)}
      </div></div><div><h3 className="list-row-doc-label">이미지와 텍스트</h3><div className="list-row-doc-surface">
        <ListRow border="none" left={<ListRow.Asset shape="circle" aria-hidden="true"><img src="/favicon.svg" alt="" width={40} height={40} /></ListRow.Asset>} contents={<ListRow.Texts top="Bibbidi" bottom="서비스를 구분하는 이미지" />} />
        <ListRow left={<ListRow.Asset aria-hidden="true">31일</ListRow.Asset>} contents={<ListRow.Texts top="방문 일정" bottom="10월 31일" />} />
      </div></div></div>
    </div>
    <pre className="list-row-doc-code"><code>{`<ListRow
  left={<ListRow.Asset shape="circle" size="small" aria-hidden="true">
    <img src="/favicon.svg" alt="" width={40} height={40} />
  </ListRow.Asset>}
  contents={<ListRow.Texts top="Bibbidi" bottom="서비스를 구분하는 이미지" />}
/>`}</code></pre>
    <p className="list-row-doc-note">기본 배경은 brand-weak예요. 원본 아이콘의 크기는 직접 지정하고, 이미지는 틀을 채워요. 날짜나 순서가 중요한 정보라면 본문에도 전달하세요. 애니메이션 에셋은 직접 넣을 수 있으며 모션 줄이기 대응은 전달하는 에셋에서 처리해요.</p>
  </div>;
}

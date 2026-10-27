import { MapPin } from 'lucide-react';
import { ListRow, type ListRowVerticalPadding } from '../../../../components/list-row';

const paddings: { name: ListRowVerticalPadding; value: number }[] = [
  { name: 'small', value: 8 }, { name: 'medium', value: 12 }, { name: 'large', value: 16 }, { name: 'xlarge', value: 24 },
];

export function Appearance() {
  return <div className="list-row-doc list-row-doc-stack">
    <p className="list-row-doc-intro">높이를 고정하지 않고 콘텐츠에 상하 여백을 더해요. 기본값은 상하·좌우 모두 medium이에요. 같은 목록에서는 여백과 에셋 크기를 통일하세요.</p>
    <div className="list-row-doc-comparison">
      <div><h3 className="list-row-doc-label">상하 여백 · 한쪽 기준</h3><div className="list-row-doc-surface">{paddings.map(({ name, value }, index) => <ListRow key={name} verticalPadding={name} border={index ? 'indented' : 'none'} contents={<ListRow.Texts top={name} />} right={`${value}px`} />)}</div></div>
      <div><h3 className="list-row-doc-label">좌우 여백 · none 0px / small 20px / medium 24px</h3><div className="list-row-doc-surface">
        <ListRow horizontalPadding="small" border="none" contents={<ListRow.Texts top="small" bottom="좁은 컨테이너에서 사용해요" />} />
        <ListRow horizontalPadding="medium" contents={<ListRow.Texts top="medium" bottom="기본 여백으로 사용해요" />} />
      </div><div className="list-row-doc-surface" style={{ paddingInline: 24 }}>
        <ListRow horizontalPadding="none" border="none" contents={<ListRow.Texts top="none" bottom="부모가 좌우 여백을 제공해요" />} />
      </div><p className="list-row-doc-note">들여쓴 구분선은 행 위에 표시하고, 양 끝을 좌우 여백에 맞춰요. none이면 행 양 끝까지 이어져요. 목록의 첫 행은 border="none"으로 시작해요.</p></div>
    </div>
    <div className="list-row-doc-comparison">
      <div><h3 className="list-row-doc-label">수직 정렬 · top</h3><div className="list-row-doc-surface"><ListRow border="none" leftAlignment="top" rightAlignment="top" left={<ListRow.Asset aria-hidden="true"><MapPin size={22} /></ListRow.Asset>} contents={<ListRow.Texts top="방문할 웨딩홀" middle="서울시 강남구" bottom="도착하면 1층 안내 데스크에서 예약자 이름을 알려주세요" />} right="예약" /></div></div>
      <div><h3 className="list-row-doc-label">수직 정렬 · center</h3><div className="list-row-doc-surface"><ListRow border="none" left={<ListRow.Asset aria-hidden="true"><MapPin size={22} /></ListRow.Asset>} contents={<ListRow.Texts top="방문할 웨딩홀" middle="서울시 강남구" bottom="도착하면 1층 안내 데스크에서 예약자 이름을 알려주세요" />} right="예약" /></div></div>
    </div>
    <p className="list-row-doc-note">영역 사이 간격은 12px, 행의 최소 높이는 48px이에요. Asset 크기는 xsmall 32px, small 40px, medium 48px이며 card의 너비는 높이의 ¾이에요. 좌우 영역은 각각 행 내부 너비의 35% 이내로 배치해 본문 공간을 확보해요.</p>
  </div>;
}

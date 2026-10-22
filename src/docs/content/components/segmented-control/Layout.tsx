import { SegmentedControl } from '../../../../components/segmented-control';

const categories = ['전체', '웨딩홀', '스튜디오', '드레스', '메이크업', '예물·예단', '신혼여행', '혼수', '청첩장', '기타'];

export function Layout() {
  return (
    <div className="segmented-doc">
      <p className="segmented-doc-intro">fixed는 가용 너비를 항목 수만큼 균등하게 나눠요. fluid는 문구에 맞는 너비를 사용하고, 영역을 넘으면 가로로 스크롤해요. 선택한 항목은 보이는 영역 안으로 이동해요.</p>
      <div className="segmented-doc-stack">
        <div>
          <h3 className="segmented-doc-label">fixed · 균등한 너비</h3>
          <SegmentedControl defaultValue="all" aria-label="균등 배치 예제">
            <SegmentedControl.Item value="all">전체</SegmentedControl.Item>
            <SegmentedControl.Item value="mine">내 일정</SegmentedControl.Item>
            <SegmentedControl.Item value="shared">함께하는 일정</SegmentedControl.Item>
          </SegmentedControl>
        </div>
        <div>
          <h3 className="segmented-doc-label">fluid · 내용 너비와 가로 스크롤</h3>
          <SegmentedControl className="segmented-doc-scroll-example" alignment="fluid" defaultValue="전체" aria-label="준비 카테고리">
            {categories.map((category) => <SegmentedControl.Item key={category} value={category}>{category}</SegmentedControl.Item>)}
          </SegmentedControl>
          <p className="segmented-doc-note">가로로 스크롤하거나 방향키로 이동해보세요. 시작 부분이 가려지면 화살표 버튼으로 처음으로 돌아갈 수 있어요. 이 버튼은 선택값을 바꾸지 않아요.</p>
        </div>
      </div>
      <pre className="segmented-doc-code"><code>{`<SegmentedControl alignment="fluid" defaultValue="전체" aria-label="준비 카테고리">
  {categories.map((category) => (
    <SegmentedControl.Item key={category} value={category}>
      {category}
    </SegmentedControl.Item>
  ))}
</SegmentedControl>`}</code></pre>
    </div>
  );
}

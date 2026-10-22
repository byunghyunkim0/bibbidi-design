import { SegmentedControl } from '../../../../components/segmented-control';

export function Sizes() {
  return (
    <div className="segmented-doc">
      <p className="segmented-doc-intro">기본값은 small이에요. 터치 조작이 주가 되는 화면이나 더 여유 있는 선택 영역에는 large를 사용하세요. 글자 크기가 커지거나 문구가 줄바꿈되면 높이도 함께 늘어나요.</p>
      <div className="segmented-doc-stack">
        {(['small', 'large'] as const).map((size) => (
          <div key={size}>
            <h3 className="segmented-doc-label">{size}</h3>
            <SegmentedControl size={size} defaultValue="list" aria-label={`${size} 크기 예제`}>
              <SegmentedControl.Item value="list">목록 보기</SegmentedControl.Item>
              <SegmentedControl.Item value="calendar">달력 보기</SegmentedControl.Item>
            </SegmentedControl>
          </div>
        ))}
      </div>
      <pre className="segmented-doc-code"><code>{`<SegmentedControl size="large" defaultValue="list" aria-label="보기 방식">
  <SegmentedControl.Item value="list">목록 보기</SegmentedControl.Item>
  <SegmentedControl.Item value="calendar">달력 보기</SegmentedControl.Item>
</SegmentedControl>`}</code></pre>
    </div>
  );
}

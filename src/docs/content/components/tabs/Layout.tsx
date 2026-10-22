import { CategoryExample, moreCategories } from './examples/CategoryExample';

export function Layout() {
  return (
    <div className="tab-doc">
      <p className="tab-doc-intro">기본 배치는 탭이 가용 너비를 나눠 사용해요. 항목이 많거나 이름이 길면 <code>fluid</code>로 내용에 맞는 너비와 가로 스크롤을 사용하세요. 선택한 항목은 스크롤 영역 안으로 들어와요.</p>
      <div className="tab-doc-stack">
        <div><h3 className="tab-doc-label">fluid · 내용 너비와 가로 스크롤</h3><CategoryExample items={moreCategories} fluid label="스크롤 예제" /></div>
        <div><h3 className="tab-doc-label">itemGap · 항목 사이 간격</h3><CategoryExample items={moreCategories} fluid itemGap={24} label="간격 예제" /></div>
      </div>
      <pre className="tab-doc-code"><code>{`<Tab fluid itemGap={24} onChange={setSelected} aria-label="준비 카테고리">
  {categories.map((category, index) => (
    <Tab.Item key={category.id} selected={selected === index}>
      {category.label}
    </Tab.Item>
  ))}
</Tab>`}</code></pre>
    </div>
  );
}

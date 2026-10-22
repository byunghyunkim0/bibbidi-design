import { CategoryExample } from './examples/CategoryExample';

export function States() {
  return (
    <div className="tab-doc">
      <p className="tab-doc-intro"><code>redBean</code>은 새로운 내용이 있는 탭에 점을 표시해요. 스크린 리더에는 “업데이트 있음”을 함께 전달해요. <code>disabled</code>인 항목은 클릭과 키보드 이동에서 제외해요.</p>
      <CategoryExample label="상태 예제" items={[
        { label: '진행 중', description: '지금 준비 중인 일정을 확인해요.' },
        { label: '새 소식', description: '새로 도착한 소식을 확인해요.', redBean: true },
        { label: '완료', description: '완료한 일정을 확인해요.', disabled: true },
      ]} />
      <pre className="tab-doc-code"><code>{`<Tab.Item selected={selected === 1} redBean>새 소식</Tab.Item>
<Tab.Item selected={selected === 2} disabled>완료</Tab.Item>`}</code></pre>
    </div>
  );
}

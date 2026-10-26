export function Usage() {
  return <div className="panel-doc">
    <p>header에는 Panel.Header 또는 TopNavigation을, footer에는 Button 같은 액션을 전달해요. 제목 편집기나 더보기 메뉴도 슬롯 안에서 조합할 수 있어요. footer를 생략하면 본문이 남은 높이를 사용해요.</p>
    <p>제목 영역에 자체 heading이나 편집 form이 필요하면 Panel.Header의 title 대신 heading을 사용해요. 제목 요소가 중첩되지 않으며 접근 가능한 이름을 연결할 ID는 전달한 heading 안에서 제공해요.</p>
    <pre className="panel-doc-code"><code>{`<aside aria-labelledby="task-title" style={{ height: '100%' }}>
  <Panel
    header={<Panel.Header title="웨딩홀 방문" titleId="task-title" />}
  >
    {details}
  </Panel>
</aside>`}</code></pre>
    <p>작성 화면에서는 form이 Panel을 감싸게 해요. footer의 제출 버튼도 같은 form에 속하므로 Enter와 저장 버튼이 동일한 제출 처리를 사용해요. 부모 영역과 form에 높이를 지정해야 본문 안에서 스크롤돼요.</p>
    <pre className="panel-doc-code"><code>{`<form onSubmit={handleSubmit} style={{ height: '100%' }}>
  <Panel
    header={<Panel.Header title="일정 추가" />}
    footer={<>
      <Button onClick={requestClose}>취소</Button>
      <Button type="submit" disabled={pending}>저장</Button>
    </>}
  >
    {fields}
  </Panel>
</form>`}</code></pre>
    <p>나란히 배치할 때는 <a href="#/workspace-layout">Workspace Layout</a>의 aside에 넣어요. 겹쳐 표시할 때는 <a href="#/panel-overlay">Panel Overlay</a>가 모달 역할을 제공해요. 모바일 작성 헤더는 <a href="#/top-navigation">Top Navigation</a>으로 교체할 수 있어요.</p>
  </div>;
}

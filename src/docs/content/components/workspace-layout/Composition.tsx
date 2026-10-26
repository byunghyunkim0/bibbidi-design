export function Composition() {
  return <div className="workspace-layout-doc workspace-layout-doc-stack">
    <p>체크리스트는 본문에 목록을, 캘린더는 달력을 넣어요. navigation에는 화면 내부의 카테고리 탐색을 넣고, aside에는 선택한 항목의 상세나 보조 작업을 넣어요. 탐색과 보조 영역은 각각 생략할 수 있어요.</p>
    <pre className="workspace-layout-doc-code"><code>{`<PageContainer width="wide">
  <WorkspaceLayout
    navigation={categories}
    asideOpen={selectedItem !== null}
    aside={({ asidePlacement, isMobile }) => {
      if (asidePlacement === 'docked') {
        return <aside aria-label="선택 항목 상세">
          <Panel header={panelHeader}>{detail}</Panel>
        </aside>;
      }
      return isMobile ? (
        <BottomSheet open onClose={close} header={title}>
          {detail}
        </BottomSheet>
      ) : (
        <PanelOverlay open onClose={close} aria-label="선택 항목 상세">
          <Panel header={panelHeader} footer={actions}>{detail}</Panel>
        </PanelOverlay>
      );
    }}
  >
    {taskList /* 캘린더에서는 calendar */}
  </WorkspaceLayout>
</PageContainer>`}</code></pre>
    <p>모바일의 긴 작성은 PanelOverlay의 placement="fullscreen"으로 구성할 수 있어요. 나란히 표시하는 Panel의 부모에는 높이를 지정하세요. 레이아웃은 레이어의 표시 방식이나 닫기 정책을 강제하지 않아요.</p>
    <p>navigation은 하나의 DOM을 유지해요. 상단에서는 가로 탐색, 측면에서는 세로 탐색이 되도록 슬롯 내용의 표시를 구성하세요. 루트의 <code>data-navigation="top | side | none"</code>으로 스타일을 연결할 수 있어요. 키보드 이동 방향이 바뀌는 컴포넌트는 실제 방향과 접근성 속성도 함께 맞추세요.</p>
    <p>화면 전체 배경과 최소 높이는 <a href="#/app-layout">App Layout</a>, 최대 너비와 바깥 여백은 <a href="#/page-container">Page Container</a>에서 제공해요. WorkspaceLayout은 배치만 담당하며 배경을 지정하지 않아요. 패널의 틀은 <a href="#/panel">Panel</a>, 레이어 상호작용은 <a href="#/panel-overlay">Panel Overlay</a>·<a href="#/bottom-sheet">Bottom Sheet</a>에서 제공해요.</p>
  </div>;
}

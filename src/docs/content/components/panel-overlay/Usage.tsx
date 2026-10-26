export function Usage() {
  return <div className="panel-doc">
    <p>side는 화면 우측에 상세 너비 토큰을 사용하는 패널을 표시해요. fullscreen은 전체 너비를 사용해 긴 작성 흐름을 구성해요. 표시 방식은 사용처에서 정하며 자동 중단점은 없어요.</p>
    <pre className="panel-doc-code"><code>{`<PanelOverlay
  open={open}
  placement={isMobile ? 'fullscreen' : 'side'}
  aria-labelledby="compose-title"
  onClose={requestClose}
  closeOnEscape={!pending}
  closeOnDimmerClick={!pending}
>
  <form onSubmit={handleSubmit} style={{ height: '100%' }}>
    <Panel
      header={<Panel.Header title="일정 추가" titleId="compose-title" />}
      footer={<Button type="submit" disabled={pending}>저장</Button>}
    >
      {fields}
    </Panel>
  </form>
</PanelOverlay>`}</code></pre>
    <p>onClose는 닫기 요청이에요. 컴포넌트는 open을 직접 바꾸지 않으므로 작성 중이면 확인창을 열고, 확인한 뒤 open을 false로 바꿔요. 헤더 닫기와 취소 버튼에도 같은 함수를 연결하세요. 제출 중에는 버튼과 Escape·바깥 클릭을 함께 비활성화해요.</p>
    <p>open을 false로 바꾸면 패널과 배경막의 퇴장 애니메이션 뒤 닫혀요. onExited까지 PanelOverlay와 표시하던 본문을 유지하세요. 선택 항목이나 폼 내용을 동시에 지우면 퇴장 중 화면이 비거나 애니메이션을 건너뛸 수 있어요. 조건부로 컴포넌트를 즉시 제거하면 애니메이션 없이 정리돼요.</p>
    <p>side ↔ fullscreen 전환은 같은 DOM을 유지해요. 나란히 배치된 Panel이나 BottomSheet로 전환하면 다시 마운트될 수 있으므로 선택 항목과 입력값은 레이어 바깥에서 관리해요. 전환 후 초점까지 화면에서 직접 관리한다면 restoreFocus를 false로 설정해요. <a href="#/workspace-layout">Workspace Layout</a>은 배치만 결정해요.</p>
  </div>;
}

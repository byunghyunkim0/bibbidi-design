export function Guidelines() {
  return <div className="popover-doc popover-doc-stack">
    <div className="popover-doc-table-wrap" role="region" aria-label="오버레이 선택 기준" tabIndex={0}><table className="popover-doc-table">
      <thead><tr><th scope="col">컴포넌트</th><th scope="col">사용 목적</th><th scope="col">콘텐츠</th></tr></thead><tbody>
        <tr><th scope="row">Popover</th><td>현재 항목의 보충 정보·간단한 설정</td><td>설명, 링크, 입력, 확인 버튼</td></tr>
        <tr><th scope="row">Tooltip</th><td>요소의 짧은 설명</td><td>조작 요소 없는 짧은 문구</td></tr>
        <tr><th scope="row">Menu</th><td>동작이나 체크 항목 중 선택</td><td>일관된 형태의 메뉴 항목</td></tr>
        <tr><th scope="row">Dialog / Bottom Sheet</th><td>집중이 필요한 확인이나 여러 단계의 입력</td><td>중요한 결정, 긴 설명, 복잡한 폼</td></tr>
      </tbody></table></div>
    <ul className="popover-doc-guidelines">
      <li><strong>주변 맥락이 필요한 작은 작업에 사용해요.</strong><p>한 패널은 하나의 주제를 다뤄요. 제목은 목적을 명확하게 쓰고, 설명과 동작은 짧게 유지하세요. 화면의 다른 기능을 막지 않으므로 중요한 결정이나 필수 입력에는 Dialog를 사용해요.</p></li>
      <li><strong>트리거와 제목에 이름을 제공해요.</strong><p>트리거는 네이티브 button 또는 버튼 속성·ref를 전달하는 Button·IconButton을 사용해요. 아이콘만 있는 버튼에는 aria-label을 지정하세요. 패널은 role="dialog", aria-modal="false"이며 제목·설명과 연결돼요.</p></li>
      <li><strong>호버에만 의존하지 않아요.</strong><p>클릭·터치·Enter·Space로 열 수 있어요. 패널 안의 링크나 입력에는 고유한 라벨을 제공하고, 방향키로 항목을 탐색하는 메뉴 동작을 추가하지 않아요. 폼 제출은 form과 명시적인 제출 버튼으로 구성하세요.</p></li>
      <li><strong>닫힘과 저장을 구분해요.</strong><p>바깥 클릭이나 Escape는 저장 완료를 의미하지 않아요. 입력값을 즉시 반영할지, 저장 버튼에서 확정할지 사용 화면에서 결정하세요. 저장 실패가 있으면 Popover.Close의 이벤트를 취소하거나 제어형 상태를 사용해 닫히지 않도록 해요.</p></li>
    </ul>
    <p className="popover-doc-note">네이티브 Popover API를 사용하는 컴포넌트예요. 패널은 top layer에 표시되어 부모의 overflow에 잘리지 않아요. 지원하지 않는 브라우저를 위한 별도 폴리필은 포함하지 않아요. 동작 기반: <a href="https://html.spec.whatwg.org/multipage/popover.html" target="_blank" rel="noreferrer">HTML Standard · Popover ↗</a></p>
  </div>;
}

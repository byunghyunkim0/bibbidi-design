export function Guidelines() {
  return <div className="panel-doc"><ul className="panel-doc-guidelines">
    <li><strong>사용처에서 영역의 이름을 제공해요.</strong><p>Panel 루트는 div예요. 병렬 상세는 이름 있는 aside로 감싸고, 모달에서는 PanelOverlay에 aria-labelledby 또는 aria-label을 전달하세요. 모달 내부에 별도의 dialog 역할을 추가하지 않아요.</p></li>
    <li><strong>본문에만 스크롤을 만들어요.</strong><p>부모의 높이를 정하고 중첩된 flex 영역에는 min-height: 0을 적용하세요. header와 footer는 고정 영역이에요. 긴 제목과 버튼이 좁은 화면에서도 잘리지 않는지 확인하세요.</p></li>
    <li><strong>화면이 입력 상태와 닫기 정책을 관리해요.</strong><p>Panel은 초점을 가두거나 Escape로 닫지 않아요. 입력 검증·저장·작성 취소 확인은 사용처가 담당해요. 반응형 배치 전환 중에도 유지할 값은 패널 바깥에서 관리하세요.</p></li>
    <li><strong>모바일 헤더의 안전 영역은 한 번 적용해요.</strong><p>TopNavigation에 safeArea를 전달하면 상단 안전 영역을 확보해요. 하단 액션은 Panel의 footer가 안전 영역 여백을 제공해요.</p></li>
  </ul></div>;
}

export function Guidelines() {
  return <div className="panel-doc"><ul className="panel-doc-guidelines">
    <li><strong>모달에 이름을 제공해요.</strong><p>aria-labelledby를 Panel.Header의 titleId에 연결하거나 aria-label을 전달하세요. 네이티브 dialog의 showModal로 배경 접근과 클릭을 차단해요. 나란히 표시하는 패널에는 Panel만 사용해요.</p></li>
    <li><strong>초점의 진입과 복귀를 연결해요.</strong><p>initialFocusRef가 있으면 해당 요소, 없으면 첫 번째 조작 요소로 초점을 옮겨요. 조작 요소가 없으면 레이어 자체에 초점을 둬요. 닫힌 뒤 returnFocusRef 또는 열기 전 요소로 돌아가고, 제거·비활성·숨김 상태라면 fallbackFocusRef를 사용해요.</p></li>
    <li><strong>중첩 레이어가 현재 작업을 담당해요.</strong><p>확인창은 기존 Dialog를, 모바일 날짜·시간 선택은 BottomSheet를 조합하세요. 상위 패널이 열린 다음 하위 모달을 최상단에 표시하며 포털로 열린 하위 모달의 Escape가 상위 패널까지 닫지 않아요. 하위 레이어를 닫으면 그 레이어의 트리거로 돌아가요. 레이어를 연 JSX도 PanelOverlay의 자식으로 구성하세요.</p></li>
    <li><strong>스크롤과 키보드 공간을 확보해요.</strong><p>열린 동안 body 스크롤을 잠가요. 별도 앱 스크롤 영역이 있으면 scrollContainer도 전달하세요. BottomSheet와 잠금 소유권을 공유해 먼저 닫힌 레이어가 스크롤을 풀지 않아요. 모바일 키보드가 열리면 보이는 뷰포트 높이에 맞추고 입력 위치를 드러내요.</p></li>
    <li><strong>전체 화면에는 닫기 버튼이 필요해요.</strong><p>fullscreen에는 누를 수 있는 바깥 영역이 없어요. TopNavigation의 뒤로·닫기 버튼을 제공하세요. 동작 축소 설정에서는 패널의 진입·퇴장 애니메이션을 생략해요.</p></li>
  </ul></div>;
}

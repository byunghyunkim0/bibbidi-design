export function Guidelines() {
  return (
    <div className="loader-doc">
      <ul className="loader-doc-guidelines">
        <li><strong>완료 비율을 알 수 없을 때 사용해요.</strong><p>데이터 요청처럼 진행률을 계산할 수 없는 대기 상태에 사용해요. 전체 양과 완료한 양을 알 수 있다면 Progress Bar로 진행률을 보여주세요.</p></li>
        <li><strong>기다리는 영역 가까이에 배치해요.</strong><p>Loader는 자체적으로 화면을 덮거나 입력을 막지 않아요. 콘텐츠가 바뀌는 영역 안에 배치하고 높이를 확보해 화면이 갑자기 움직이지 않도록 해요. 버튼의 작업 상태는 Button의 loading 속성을 사용하세요.</p></li>
        <li><strong>어떤 작업인지 텍스트로 알려줘요.</strong><p>label에 불러오는 대상을 적어요. 기본적으로 status 역할과 polite 알림을 제공하고, 레이블이 없으면 화면에 보이지 않는 “불러오는 중이에요” 텍스트를 제공해요. 여러 Loader를 함께 표시하면 대표 상태 하나만 알리고, 나머지는 aria-hidden으로 숨겨 중복 안내를 줄이세요.</p></li>
        <li><strong>동작 줄이기 설정을 존중해요.</strong><p>시스템에서 동작 줄이기를 설정하면 회전을 멈춰요. 레이블은 계속 표시되므로 움직임만으로 로딩 상태를 설명하지 않아요. Loader로 키보드 초점을 이동하지 않으며, 갱신되는 콘텐츠 영역에는 aria-busy를 설정해요.</p></li>
        <li><strong>응답이 오면 대기 상태를 끝내요.</strong><p>실패한 요청에 Loader를 계속 표시하지 않아요. 오류 이유와 다시 시도할 방법을 안내하고, 성공하면 실제 콘텐츠로 교체해요. 완료 시간이나 퍼센트를 임의로 표시하지 않아요.</p></li>
      </ul>
      <p className="loader-doc-source"><a href="https://tossmini-docs.toss.im/tds-mobile/components/loader/" target="_blank" rel="noreferrer">참고: Toss Design System · Loader ↗</a><br />크기·타입·여러 줄 레이블 구성을 참고했어요. 원형 스피너의 크기와 모션, 색상 토큰, 접근성 처리는 Bibbidi 구현 기준이에요.</p>
    </div>
  );
}

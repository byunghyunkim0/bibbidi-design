export function Guidelines() {
  return <div className="list-footer-doc">
    <ul className="list-footer-doc-guidelines">
      <li><strong>해당 목록의 보조 동작에 사용해요.</strong><p>추가 조회와 펼치기에 사용하고 저장·예약·다음 단계처럼 화면의 주요 결정은 <a href="#/button">Button</a>으로 표현해요. 목록의 각 항목은 <a href="#/list-row">List Row</a>, 목록 제목은 <a href="#/list-header">List Header</a>가 맡아요.</p></li>
      <li><strong>목록 바깥, 바로 아래에 배치해요.</strong><p>ul·ol의 직접 자식으로 버튼을 넣지 않아요. 목록과 푸터를 section이나 같은 컨테이너로 묶고, 헤더·행·푸터의 콘텐츠 여백을 맞춰요.</p></li>
      <li><strong>동작의 대상이 이름에 드러나게 해요.</strong><p>‘준비 일정 더 불러오기’처럼 구체적인 문구를 사용해요. 화면에 ‘더 보기’만 표시한다면 aria-label에 목록 이름과 동작을 함께 적어요. 접근 가능한 이름에는 화면의 버튼 문구도 포함하세요. 아이콘은 장식으로 처리되므로 이름을 대신할 수 없어요.</p></li>
      <li><strong>기본 버튼의 조작을 유지해요.</strong><p>네이티브 button으로 Tab 이동, Enter·Space 실행과 포커스 표시를 제공해요. children과 icon 안에 다른 버튼·링크·입력을 중첩하지 않아요. 아이콘은 의미를 보완하는 작은 표시로 사용해요.</p></li>
      <li><strong>펼치기와 데이터 조회를 구분해 연결해요.</strong><p>내용을 접고 펼치면 aria-expanded와 aria-controls를 사용해요. 추가 데이터를 조회하는 버튼은 aria-controls로 목록을 연결하고, 로딩과 추가 개수는 별도 role="status"로 알려요. 데이터 조회에 aria-expanded를 억지로 붙이지 않아요.</p></li>
      <li><strong>서비스의 상태는 화면에서 관리해요.</strong><p>남은 개수, 조회 요청, 실패 시 재시도와 완료 후 포커스는 사용처가 결정해요. disabled는 네이티브 비활성화로 Tab 순서에서 제외하고, loading은 반복 실행을 막으면서 포커스를 유지해요.</p></li>
    </ul>
    <p className="list-footer-doc-source">참고: <a href="https://tossmini-docs.toss.im/tds-mobile/components/list-footer/" target="_blank" rel="noreferrer">TDS · ListFooter ↗</a>. 목록 하단 동작과 아이콘·구분선의 구성을 참고하고, Bibbidi의 색상·타이포그래피·목록 여백에 맞췄어요. 외형은 공개 옵션으로 조절하며 별도의 텍스트·그림자 하위 API는 제공하지 않아요.</p>
  </div>;
}

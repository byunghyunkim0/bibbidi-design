export function Guidelines() {
  return <div className="result-doc">
    <ul className="result-doc-guidelines">
      <li><strong>화면의 주된 상태를 전달해요.</strong><p>신청 완료, 조회 실패, 비어 있는 목록처럼 화면의 중심 메시지에 사용해요. 기존 흐름을 유지하며 짧게 알릴 때는 Toast, 진행 전 확인을 받을 때는 Dialog를 사용해요. 입력 오류는 해당 필드 가까이에서 안내해요.</p></li>
      <li><strong>상황을 구체적으로 설명해요.</strong><p>데이터가 아직 없는 상태와 검색 조건에 맞는 결과가 없는 상태를 구분해요. 실패를 성공처럼 표현하거나, 이유 없이 사용자의 잘못으로 돌리지 않아요. 다음 행동이 필요 없다면 버튼을 생략해요.</p></li>
      <li><strong>문서 흐름에 맞는 제목 단계를 선택해요.</strong><p>제목은 기본 h2이며 headingLevel로 바꿀 수 있어요. 페이지의 유일한 제목이라면 h1, 기존 제목 아래의 결과라면 그에 맞는 단계를 지정하세요. 글자 크기는 제목 단계와 관계없이 같은 토큰을 사용해요. title에는 텍스트나 인라인 요소를 넣고 제목 태그를 중첩하지 않아요.</p></li>
      <li><strong>상태 변화와 초점은 화면에서 관리해요.</strong><p>Result는 제목과 설명으로 이름 붙인 section이며 자동 알림이나 초점 이동을 실행하지 않아요. 비동기 결과로 기존 내용이 교체되면 사용처에서 간결한 role="status" 알림을 제공하거나 결과 영역으로 초점을 이동하세요. 둘을 중복 적용해 같은 메시지를 반복해서 읽지 않게 해요.</p></li>
      <li><strong>텍스트와 키보드만으로도 이해할 수 있게 해요.</strong><p>색이나 아이콘만으로 성공·실패를 구분하지 않아요. figure는 장식용으로 숨기고, Result.Button은 실제 button으로 렌더링해 Tab·Enter·Space를 지원해요. 동작 중 버튼이 사라질 때의 초점은 사용하는 화면에서 처리하세요. 긴 문구와 좁은 화면에서도 본문을 자르지 않아요.</p></li>
    </ul>
    <p className="result-doc-source"><a href="https://tossmini-docs.toss.im/tds-mobile/components/result/" target="_blank" rel="noreferrer">참고: Toss Design System · Result ↗</a><br />figure·title·description·button의 구성과 장식 요소 처리 방식을 참고했어요. Bibbidi의 색상·타이포그래피·Button을 사용하며, headingLevel과 버튼 기본값은 이 프로젝트의 구현 기준이에요.</p>
  </div>;
}

export function Guidelines() {
  return (
    <div className="button-doc">
      <ul className="button-doc-guidelines">
        <li><strong>실행할 행동을 구체적으로 써요.</strong><p>한 영역의 핵심 행동에 primary fill을 사용해요. “확인”보다 “저장하기”처럼 결과를 예상할 수 있는 문구를 권장해요. 삭제 같은 되돌리기 어려운 행동에는 danger를 사용해요.</p></li>
        <li><strong>배경과 터치 영역을 고려해요.</strong><p>light는 어두운 배경 위에서 사용해요. 작은 버튼은 주변에 충분한 간격을 두고, 모바일의 주요 행동에는 large나 xlarge를 우선 사용해요.</p></li>
        <li><strong>기본 HTML 동작을 활용해요.</strong><p>Enter와 Space로 실행할 수 있고 키보드 초점이 표시돼요. 기본 type은 button이에요. 폼 제출에는 type="submit"을 명시하고, 페이지 이동에는 링크 요소를 사용해요.</p></li>
        <li><strong>처리 상태와 이름을 전달해요.</strong><p>로딩에는 aria-busy와 aria-disabled가 적용돼요. 버튼 문구는 접근 가능한 이름으로 유지돼요. 아이콘만 넣으면 aria-label을 제공하고, 처리 결과는 별도의 role="status" 영역으로 알려주세요. 모션 줄이기 설정에서는 로더가 움직이지 않아요.</p></li>
      </ul>
      <p className="button-doc-source"><a href="https://tossmini-docs.toss.im/tds-mobile/components/button/" target="_blank" rel="noreferrer">참고: Toss Design System · Button ↗</a><br />옵션 구성과 상태 표현을 참고하고, 색상과 타이포그래피는 Bibbidi 토큰을 적용했어요.</p>
    </div>
  );
}

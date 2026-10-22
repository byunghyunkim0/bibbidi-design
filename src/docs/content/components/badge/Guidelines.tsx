export function Guidelines() {
  return (
    <div className="badge-doc">
      <ul className="badge-doc-guidelines">
        <li><strong>색상과 문구로 의미를 함께 전달해요</strong><p>‘완료’, ‘확인 필요’처럼 상태를 직접 적어요. 색상만으로 성공이나 오류를 구분하지 않아요.</p></li>
        <li><strong>짧고 구체적인 문구를 사용해요</strong><p>한두 단어로 상태를 표현하고, 자세한 이유와 다음 행동은 본문에서 설명해요. 긴 문구는 줄바꿈되며 전체 내용을 유지해요.</p></li>
        <li><strong>행동은 버튼으로 제공해요</strong><p>배지는 정보를 전달하는 span 요소예요. 클릭·선택·삭제가 필요하면 버튼이나 선택 컴포넌트를 사용하고, 배지에 초점이나 버튼 역할을 추가하지 않아요.</p></li>
        <li><strong>변경 알림은 필요한 곳에만 적용해요</strong><p>기본 배지는 스크린 리더가 일반 텍스트로 읽어요. 작업 결과가 실시간으로 바뀌어 안내가 필요할 때만 role="status"를 지정해요. 반복 목록의 모든 배지에 넣지 않아요.</p></li>
      </ul>
      <p className="badge-doc-source">참고: <a href="https://tossmini-docs.toss.im/tds-mobile/components/badge/" target="_blank" rel="noreferrer">TDS Mobile Badge</a>의 크기와 스타일 구성을 참고하고, 색상과 타이포그래피는 Bibbidi 토큰에 맞췄어요.</p>
    </div>
  );
}

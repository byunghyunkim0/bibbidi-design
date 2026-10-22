export function Guidelines() {
  return (
    <div className="grid-list-doc">
      <ul className="grid-list-doc-guidelines">
        <li><strong>같은 목적의 메뉴를 묶어요.</strong><p>각 항목은 독립적인 동작을 실행해요. 항목의 크기와 이미지 비율을 맞추고, 이미지 아래에는 이동할 곳이나 실행할 일을 명확하게 적어요.</p></li>
        <li><strong>열 개수는 콘텐츠에 맞춰요.</strong><p>column은 화면이 좁아져도 지정한 값을 유지해요. 좁은 영역이나 긴 문구에는 1열 또는 2열을 선택하세요. 문구는 생략하지 않고 줄바꿈되며, 같은 행의 항목은 가장 긴 내용에 맞춰 높이를 공유해요.</p></li>
        <li><strong>이미지는 텍스트를 보조해요.</strong><p>image에는 크기를 지정한 이미지나 아이콘을 전달해요. 이미지 영역은 보조 기술에서 숨기므로 의미는 children의 텍스트에 담으세요. img를 사용하면 alt=""를 지정해요.</p></li>
        <li><strong>목록과 동작에 이름을 제공해요.</strong><p>GridList는 ul, 항목은 li 안의 button으로 렌더링돼요. 목록에는 aria-label 또는 aria-labelledby를 지정하고, 버튼 이름은 보이는 텍스트로 제공해요. 기본 버튼 타입은 button이므로 폼을 제출하지 않아요.</p></li>
      </ul>
      <p className="grid-list-doc-source"><a href="https://tossmini-docs.toss.im/tds-mobile/components/grid-list/" target="_blank" rel="noreferrer">참고: Toss Design System · GridList ↗</a><br />열 구성과 이미지·텍스트 배치, 터치 확대 피드백을 참고했어요. 색상과 글꼴은 Bibbidi의 공통 토큰을 사용해요.</p>
    </div>
  );
}

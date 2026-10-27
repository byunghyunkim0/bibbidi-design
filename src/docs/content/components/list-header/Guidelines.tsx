export function Guidelines() {
  return <div className="list-header-doc">
    <ul className="list-header-doc-guidelines">
      <li><strong>목록과 정보 그룹의 제목을 맡아요.</strong><p>‘할 일 정보’, ‘일정 2개’처럼 아래 콘텐츠를 설명하는 섹션에 사용해요. 페이지 제목은 PageHeader, 패널 전체 제목은 Panel.Header, 개별 항목은 ListRow로 구성해요. 카테고리·상태처럼 이름과 값이 짝을 이루는 정보는 ListRow.Description으로 표현할 수 있어요.</p></li>
      <li><strong>제목과 동작을 구분해요.</strong><p>title에는 텍스트나 개수 같은 인라인 표시를 넣고, 추가·더보기 버튼은 right에 전달해요. 헤더 전체를 버튼으로 만들거나 제목 요소 안에 버튼을 중첩하지 않아요. 긴 제목은 줄바꿈하고 공간이 부족하면 우측 콘텐츠가 다음 줄로 이어져요.</p></li>
      <li><strong>좌우 여백의 담당을 맞춰요.</strong><p>horizontalPadding의 medium·small·none은 ListRow와 같은 좌우 여백을 제공해요. Panel·BottomSheet처럼 부모가 본문 여백을 제공하면 둘 다 none을 사용해요. 행의 기본 medium은 유지되므로 기존 목록은 바뀌지 않아요. none에서는 들여쓴 구분선도 행 양 끝까지 이어져요.</p></li>
      <li><strong>실제 제목 계층으로 연결해요.</strong><p>headingLevel의 기본값은 2예요. 패널 제목이 h2라면 내부 ListHeader는 3으로 지정하세요. titleId를 section의 aria-labelledby와 연결하고, 목록은 ul·li, 이름·값은 dl·dt·dd 의미를 유지해요. headingLevel은 글자 크기를 바꾸지 않아요.</p></li>
      <li><strong>데이터와 서비스 동작은 사용처가 정해요.</strong><p>개수 계산, 저장 요청, 권한에 따른 버튼 표시와 포커스 복귀는 화면에서 관리해요. ListHeader는 전달한 콘텐츠의 배치와 공통 외형을 제공해요.</p></li>
    </ul>
    <p className="list-header-doc-source">참고: <a href="https://tossmini-docs.toss.im/tds-mobile/components/list-header/" target="_blank" rel="noreferrer">TDS · ListHeader ↗</a>. 섹션 제목·설명·우측 콘텐츠의 역할을 참고해 Bibbidi의 타이포그래피와 여백 규칙으로 구성했어요. 전용 제목 선택기·텍스트 버튼 API는 제공하지 않아요.</p>
  </div>;
}

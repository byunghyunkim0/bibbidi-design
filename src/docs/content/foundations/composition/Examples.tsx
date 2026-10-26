export function Examples() {
  return <div className="composition-doc">
    <p>체크리스트는 공용 동작과 업무 정보를 조합하는 사례예요. 다음 경계를 적용해 화면의 책임을 유지해요.</p>
    <div className="composition-doc-table-wrap" role="region" aria-label="체크리스트의 공용 요소와 화면 책임" tabIndex={0}>
      <table>
        <thead><tr><th scope="col">화면 요소</th><th scope="col">공유하는 요소</th><th scope="col">사용처의 구체화</th></tr></thead>
        <tbody>
          <tr><th scope="row">그룹 카드</th><td>AccordionPrimitive, ProgressBar</td><td>그룹 번호·제목·완료 개수와 진행률의 배치. 제목과 진행률 영역을 명시적으로 나누고 여백 보정으로 자리를 만들지 않아요.</td></tr>
          <tr><th scope="row">카테고리 선택</th><td>Checkbox의 라디오 입력, Tab</td><td>카테고리 목록·선택 상태, 라벨과 행 배치, 화면 너비에 따른 탐색 방식. 라벨을 포함한 규격이 다른 기능에서도 반복되면 공용화를 검토해요.</td></tr>
          <tr><th scope="row">페이지 헤더</th><td>PageHeader, Button, 아이콘</td><td>현재 위치·제목·완료 개수·추가 동작을 슬롯에 전달해요. 체크리스트와 로드맵은 제목·설명·액션의 공통 규격을 공유하고, 주변 여백은 각 화면에서 정해요.</td></tr>
          <tr><th scope="row">일정 행</th><td>ListRow, ListRow.Asset, Checkbox, Menu</td><td>월·일 콘텐츠, 일정 정보, 완료 시 제목의 취소선과 날짜의 보조 색상. 임의의 투명도 대신 의미에 맞는 색상 토큰을 사용해요.</td></tr>
        </tbody>
      </table>
    </div>
    <p>완료 일정도 수정하거나 미완료로 되돌릴 수 있어요. 완료 여부는 기능의 상태로 관리하고, 비활성 표현과 조작 가능 여부는 실제 사용 가능한 동작에 맞춰 전달해요.</p>
  </div>;
}

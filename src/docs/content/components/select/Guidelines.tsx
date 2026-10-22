export function Guidelines() {
  return <div className="select-doc">
    <ul className="select-doc-guidelines">
      <li><strong>값을 고르는 필드에 사용해요.</strong><p>예식 지역이나 준비 항목처럼 저장할 값을 선택할 때 사용해요. 동작을 실행하는 메뉴와 구분하고, 설명과 이미지를 펼쳐 비교해야 한다면 Select Box를 사용하세요.</p></li>
      <li><strong>선택한 뒤에도 라벨을 남겨요.</strong><p>label은 필수예요. Placeholder는 어떤 값을 고를지 안내하고 선택 후 사라져요. 추가 안내는 description, 수정이 필요한 이유는 error에 작성해요.</p></li>
      <li><strong>선택하지 않음과 “없음”을 구분해요.</strong><p>단일 선택은 같은 항목을 다시 눌러도 해제되지 않아요. “없음”도 유효한 답이면 빈 문자열 대신 none 같은 고유 값을 가진 옵션으로 제공하세요. 필수 필드는 required로 미선택 제출을 막아요.</p></li>
      <li><strong>키보드로 탐색하고 선택해요.</strong><p>Enter·Space·위아래 방향키로 열어요. 방향키는 활성 항목을 이동하고, Home·End는 처음과 끝으로 이동해요. Enter·Space로 선택하고 Escape로 닫아요. Tab은 값을 바꾸지 않고 다음 필드로 이동해요. 글자를 입력하면 해당 글자로 시작하는 항목을 찾아요.</p></li>
      <li><strong>옵션을 쉽게 훑을 수 있게 작성해요.</strong><p>짧고 명확한 라벨을 사용하고 부연 설명은 description으로 분리해요. 성격이 같은 옵션은 group으로 묶어요. 아이콘은 장식용이며 옵션 안에 버튼이나 링크를 넣지 않아요. 검색이 필요한 큰 목록에는 별도 검색형 입력을 고려하세요.</p></li>
    </ul>
    <p className="select-doc-source"><a href="https://seed-design.io/components/select" target="_blank" rel="noreferrer">참고: SEED Design · Select ↗</a><br />선택 방식과 목록 구조를 참고했어요. Bibbidi의 Ink·Gold 토큰과 기존 폼의 둥근 형태로 구현하고, 라벨·안내·오류를 하나의 컴포넌트에 포함했어요.</p>
  </div>;
}

export function Guidelines() {
  return <div className="select-doc">
    <ul className="select-doc-guidelines">
      <li><strong>값을 고르는 필드에 사용해요.</strong><p>예식 지역이나 준비 항목처럼 저장할 값을 선택할 때 사용해요. 동작을 실행하는 메뉴와 구분하고, 설명과 이미지를 펼쳐 비교해야 한다면 Select Box를 사용하세요.</p></li>
      <li><strong>선택한 뒤에도 필드의 의미를 전달해요.</strong><p>label은 필수예요. 정보 행에 이미 이름이 보이면 labelHidden으로 시각적 라벨을 숨길 수 있어요. Placeholder는 선택 후 사라지므로 필드 이름을 대신하지 않아요. 추가 안내는 description, 수정이 필요한 이유는 error에 작성해요.</p></li>
      <li><strong>저장 정책은 사용처에서 결정해요.</strong><p>즉시 저장하는 필드는 value와 open을 제어하고 closeOnSelect를 false로 지정할 수 있어요. loading은 중복 선택을 막아요. 성공 시 값 반영과 닫기, 실패 시 기존 값·오류 유지, 확인창 표시는 사용처에서 처리하세요.</p></li>
      <li><strong>선택하지 않음과 “없음”을 구분해요.</strong><p>단일 선택은 같은 항목을 다시 눌러도 해제되지 않아요. “없음”도 유효한 답이면 빈 문자열 대신 none 같은 고유 값을 가진 옵션으로 제공하세요. 필수 필드는 required로 미선택 제출을 막아요.</p></li>
      <li><strong>키보드로 탐색하고 선택해요.</strong><p>Enter·Space·위아래 방향키로 열어요. 방향키는 활성 항목을 이동하고, Home·End는 처음과 끝으로 이동해요. Enter·Space로 선택하고 Escape로 닫아요. Tab은 값을 바꾸지 않고 다음 필드로 이동해요. 글자를 입력하면 해당 글자로 시작하는 항목을 찾아요.</p></li>
      <li><strong>옵션을 쉽게 훑을 수 있게 작성해요.</strong><p>짧고 명확한 라벨을 사용하고 부연 설명은 description으로 분리해요. 성격이 같은 옵션은 group으로 묶어요. 아이콘은 장식용이며 옵션 안에 버튼이나 링크를 넣지 않아요. 검색이 필요한 큰 목록에는 별도 검색형 입력을 고려하세요.</p></li>
    </ul>
    <p className="select-doc-source"><a href="https://seed-design.io/components/select" target="_blank" rel="noreferrer">참고: SEED Design · Select ↗</a><br />선택 방식과 목록 구조를 참고했어요. Bibbidi의 Ink·Gold 토큰과 기존 폼의 둥근 형태로 구현하고, 라벨·안내·오류를 하나의 컴포넌트에 포함했어요.</p>
  </div>;
}

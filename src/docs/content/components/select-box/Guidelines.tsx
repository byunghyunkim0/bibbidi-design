export function Guidelines() {
  return <div className="select-box-doc">
    <ul className="select-box-doc-guidelines">
      <li><strong>옵션을 비교하고 선택할 때 사용해요.</strong><p>선택을 완료한 뒤 저장·확인 버튼으로 반영해요. 제목과 설명은 간결하게 작성하고, 설명은 2줄 이내를 권장해요.</p></li>
      <li><strong>그룹과 항목에 이름을 제공해요.</strong><p>그룹에는 aria-label 또는 aria-labelledby를 지정해요. 항목은 label을 이름으로, description을 보충 설명으로 전달해요. 각 value는 그룹 안에서 유일해야 해요.</p></li>
      <li><strong>박스 전체를 하나의 선택 영역으로 유지해요.</strong><p>prefix, label, description, footer에 링크·버튼·입력 요소를 넣지 마세요. 별도 동작은 박스 밖에 배치해요.</p></li>
      <li><strong>키보드는 네이티브 입력 방식을 따라요.</strong><p>단일 선택은 Tab으로 진입하고 방향키로 선택을 옮겨요. 다중 선택은 Tab으로 각 항목에 이동하고 Space로 토글해요. 비활성 항목은 건너뛰고 초점에는 별도 테두리를 표시해요.</p></li>
      <li><strong>선택 개수와 제한을 안내해요.</strong><p>hideControl을 사용할 때는 선택 가능한 개수를 함께 적어요. 다중 선택의 maxSelected에 도달하면 onLimitReached에서 읽을 수 있는 피드백을 제공하세요. maxSelected는 0 이상의 정수를 사용해요.</p></li>
      <li><strong>폼에는 name을 지정해요.</strong><p>단일 선택은 하나의 값, 다중 선택은 같은 name의 여러 값으로 제출돼요. 비활성 항목은 제출에서 제외돼요. 내부 상태는 폼 초기화를 지원하고, 외부 상태는 폼의 onReset에서 직접 초기화해야 해요.</p></li>
    </ul>
    <p className="select-box-doc-source"><a href="https://seed-design.io/components/select-box" target="_blank" rel="noreferrer">참고: SEED Design · Select Box ↗</a><br />선택 방식과 배치·상호작용을 참고했어요. 선택 상태는 Bibbidi의 Ink 테두리와 연한 Gold 배경으로 표현하고, 타이포그래피도 공통 디자인 토큰을 사용해요.</p>
  </div>;
}

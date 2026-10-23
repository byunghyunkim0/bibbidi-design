export function Guidelines() {
  return (
    <div className="checkbox-doc">
      <ul className="checkbox-doc-guidelines">
        <li><strong>각 항목을 독립적으로 선택해요.</strong><p>추가 옵션이나 약관 동의처럼 선택을 모아 제출하는 상황에 사용해요. 변경 즉시 설정을 반영할 때는 Switch를 사용하세요. 단일 선택은 라디오 입력으로 표현해요.</p></li>
        <li><strong>문구도 누를 수 있게 연결해요.</strong><p>label 안에 입력과 문구를 넣거나 htmlFor와 id를 연결하세요. 문구 없이 아이콘만 배치할 때는 aria-label이나 aria-labelledby로 목적을 알려주세요. 이름에 “체크박스”를 반복할 필요는 없어요.</p></li>
        <li><strong>브라우저의 기본 입력 동작을 사용해요.</strong><p>실제 input이 역할과 선택 상태를 보조 기술에 전달해요. Tab으로 이동하고 Space로 선택을 전환해요. 라디오 그룹은 방향키도 지원해요. 별도의 role이나 aria-checked를 덧붙이지 않아요.</p></li>
        <li><strong>상태와 초점을 함께 확인해요.</strong><p>Circle은 골드 배경과 체크 표시로, Line은 체크 표시의 색으로 선택을 구분해요. 키보드 초점에는 포커스 링이 나타나요. 설명은 aria-describedby로 연결하고, 비활성 상태는 조작할 수 없게 처리해요.</p></li>
      </ul>
      <p className="checkbox-doc-source"><a href="https://tossmini-docs.toss.im/tds-mobile/components/checkbox/" target="_blank" rel="noreferrer">참고: Toss Design System · Checkbox ↗</a><br />형태와 상태 관리 구성을 참고했어요. Bibbidi 토큰과 네이티브 input을 사용하며, 비활성 클릭의 흔들림 효과는 제공하지 않아요.</p>
    </div>
  );
}

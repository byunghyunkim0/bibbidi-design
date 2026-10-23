export function Guidelines() {
  return <div className="textarea-doc">
    <ul className="textarea-doc-guidelines">
      <li><strong>입력 내용에 맞는 공간을 제공해요.</strong><p>짧은 한 줄 답변은 Text Field를 사용해요. 자유로운 요청 사항은 자동 높이로 작성 중인 내용을 보여주고, 화면의 공간을 일정하게 유지해야 하면 고정 높이를 선택해요.</p></li>
      <li><strong>필드 이름과 입력 조건을 남겨요.</strong><p>여러 항목이 있는 폼에는 labelOption="sustain"으로 라벨을 유지해요. placeholder는 예시로, help는 길이 제한이나 필수 안내로 사용해요. 라벨을 눌러 입력으로 초점을 옮길 수 있어요.</p></li>
      <li><strong>줄바꿈과 키보드 이동을 보존해요.</strong><p>Enter는 새 줄을 입력하고, Tab은 다음 컨트롤로 이동해요. Enter만으로 폼을 제출하지 않으며 제출 버튼을 따로 제공해요. 스크린 리더에는 여러 줄 입력으로 전달돼요.</p></li>
      <li><strong>오류는 수정할 방법까지 안내해요.</strong><p>입력을 마친 시점이나 제출 시 검증하고 hasError와 help를 함께 갱신해요. help는 aria-describedby로 연결되고 변경을 정중하게 알려요. 매 입력마다 바뀌는 글자 수는 별도 영역에 표시해요.</p></li>
      <li><strong>확인만 가능한 값과 사용할 수 없는 값을 구분해요.</strong><p>readOnly는 초점·복사·제출을 허용하고 수정을 막아요. disabled는 초점과 폼 제출에서 제외돼요. 자동완성, 붙여넣기와 한글 조합 입력은 브라우저 동작을 그대로 사용해요.</p></li>
    </ul>
    <p className="textarea-doc-source"><a href="https://tossmini-docs.toss.im/tds-mobile/components/TextField/text-area/" target="_blank" rel="noreferrer">참고: Toss Design System · TextArea ↗</a><br />고정 높이와 자동 높이 구성을 참고하고 Bibbidi의 색상과 타이포그래피를 적용했어요. API 탭은 이 프로젝트의 구현을 기준으로 해요.</p>
  </div>;
}

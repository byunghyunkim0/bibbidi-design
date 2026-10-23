export function Guidelines() {
  return <div className="text-field-doc">
    <ul className="text-field-doc-guidelines">
      <li><strong>라벨은 질문을, 도움말은 입력 조건을 설명해요.</strong><p>placeholder에는 짧은 예시를 적어요. 반드시 알아야 하는 조건은 입력 중에도 남아 있는 help에 적고, 단위는 라벨에 포함해요. 여러 줄 입력에는 Textarea를 사용해요.</p></li>
      <li><strong>입력 목적에 맞는 브라우저 기능을 연결해요.</strong><p>이메일에는 type="email", 전화번호에는 type="tel"을 사용해요. autoComplete로 자동완성을 연결하고, 앞자리 0을 보존해야 하는 번호는 문자열로 관리해요. required, minLength, pattern 등 네이티브 검증 속성을 사용할 수 있어요.</p></li>
      <li><strong>오류는 사용자가 고칠 수 있게 안내해요.</strong><p>검증 시점과 제출 가능 여부는 화면에서 관리해요. hasError는 aria-invalid와 오류 외형을 적용해요. help는 입력 요소에 연결되며 변경 사항을 정중하게 알리는 라이브 영역이에요. 필드를 누르는 순간부터 오류를 표시하기보다 입력을 마쳤을 때 검증해요.</p></li>
      <li><strong>읽기 전용과 비활성화를 구분해요.</strong><p>readOnly는 값을 복사하고 제출할 수 있어요. disabled는 초점과 제출에서 제외돼요. right에 직접 넣은 액션은 그 버튼의 disabled도 함께 관리하세요.</p></li>
      <li><strong>키보드와 비밀번호 관리자를 지원해요.</strong><p>label 클릭으로 입력에 초점을 옮겨요. Tab으로 보조 버튼에 접근하고 Enter·Space로 실행해요. Password는 붙여넣기와 자동완성을 막지 않아요. 기존 비밀번호는 current-password, 새 비밀번호는 new-password를 지정해요.</p></li>
    </ul>
    <p className="text-field-doc-source"><a href="https://tossmini-docs.toss.im/tds-mobile/components/TextField/text-field/" target="_blank" rel="noreferrer">참고: Toss Design System · TextField ↗</a><br />형태와 옵션 구성을 참고하고, 스타일과 예제는 Bibbidi 토큰과 사용 맥락에 맞췄어요. API 탭은 이 프로젝트의 구현을 기준으로 해요.</p>
  </div>;
}

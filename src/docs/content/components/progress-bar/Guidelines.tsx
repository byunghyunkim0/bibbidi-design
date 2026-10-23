export function Guidelines() {
  return (
    <div className="progress-bar-doc">
      <ul className="progress-bar-doc-guidelines">
        <li><strong>전체 양을 알 때 사용해요.</strong><p>완료한 항목 수나 업로드한 용량처럼 계산 가능한 비율을 표시해요. 진행률을 알 수 없는 작업에 임의의 수치를 넣거나, 경과 시간만으로 100%를 만들지 않아요.</p></li>
        <li><strong>수치와 상태를 함께 보여줘요.</strong><p>Gold 막대만으로 상태를 전달하지 않고, 퍼센트나 완료한 항목 수를 가까이에 적어요. 오류나 일시 중지는 별도 문구로 설명하고, 100%는 실제 작업이 끝났을 때 표시해요.</p></li>
        <li><strong>무엇의 진행률인지 알려줘요.</strong><p>aria-label 또는 외부 설명을 가리키는 aria-labelledby를 제공해요. 컴포넌트는 progressbar 역할과 0~100 범위의 현재 값을 제공해요. 항목 수를 읽어주려면 aria-valuetext를 사용하세요. 레이블은 막대 안에 넣지 않아요.</p></li>
        <li><strong>조작 요소와 구분해요.</strong><p>진행 바는 값을 보여주는 용도여서 기본적으로 키보드 초점을 받지 않아요. 값을 조절하는 슬라이더처럼 사용하지 않으며, 잦은 갱신마다 aria-live 알림을 추가하지 않아요.</p></li>
      </ul>
      <p className="progress-bar-doc-source"><a href="https://tossmini-docs.toss.im/tds-mobile/components/progress-bar/" target="_blank" rel="noreferrer">참고: Toss Design System · ProgressBar ↗</a><br />진행 비율·크기·색상·애니메이션 옵션 구성을 참고하고, 기본 색상과 사용 예시는 Bibbidi에 맞췄어요.</p>
    </div>
  );
}

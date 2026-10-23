export function Timing() {
  return <div className="toast-doc">
    <p className="toast-doc-intro">duration은 밀리초 단위예요. 기본은 3초, 액션 버튼이 있으면 5초예요. 0을 지정하면 자동으로 닫히지 않으므로 닫기 버튼이나 별도 닫기 액션을 함께 제공해요.</p>
    <ul className="toast-doc-guidelines">
      <li><strong>읽거나 조작하는 동안 시간을 멈춰요.</strong><p>마우스를 올리거나 내부 버튼에 키보드 초점을 두면 자동 닫힘을 일시 정지해요. 벗어난 뒤에는 남은 시간부터 이어가고, 탭이 숨겨져 있을 때도 시간을 멈춰요.</p></li>
      <li><strong>자동 · 스와이프 · 수동 닫기를 구분해요.</strong><p>onClose는 timeout, swipe, dismiss 중 하나를 전달해요. 사용자가 메시지 영역을 일정 거리 이상 드래그하거나, 닫기 버튼을 누르거나, 토스트 내부에서 Escape를 누르면 닫기를 요청해요. open=false 갱신은 화면에서 처리해요.</p></li>
      <li><strong>상태가 바뀌면 새 내용을 읽을 시간을 줘요.</strong><p>표시 중 text나 duration을 바꾸면 타이머를 처음부터 시작해요. 같은 메시지를 다시 표시하려면 한 번 닫고 다시 열거나 예제처럼 key를 바꿔요. onExited는 닫힘 애니메이션이 끝난 뒤 호출돼요.</p></li>
    </ul>
    <pre className="toast-doc-code"><code>{`<Toast open={open} text="상담 메모를 저장했어요"
  duration={6000} dismissible
  onClose={(reason) => {
    console.log(reason); // timeout | swipe | dismiss
    setOpen(false);
  }}
  onExited={() => console.log('닫힘 완료')}
/>

<Toast open={open} text="입력 내용을 다시 확인해주세요"
  duration={0} dismissible onClose={() => setOpen(false)}
/>`}</code></pre>
    <p className="toast-doc-note">open을 직접 false로 바꿀 때는 onClose를 다시 호출하지 않아요. onExited를 사용하려면 애니메이션이 끝날 때까지 컴포넌트를 마운트해두세요. 입력 양식의 오류처럼 계속 확인해야 하는 정보는 필드의 도움말이나 화면에 남겨요.</p>
  </div>;
}

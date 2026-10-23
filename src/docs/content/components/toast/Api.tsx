const rows = [
  ['open', 'boolean', '필수', '외부에서 관리하는 표시 상태'],
  ['text', 'string', '필수', '화면과 라이브 영역에서 전달하는 메시지'],
  ['onClose', '(reason: ToastCloseReason) => void', '필수', 'timeout / swipe / dismiss 닫기 요청. open을 false로 바꾸세요.'],
  ['position', "'top' | 'bottom'", "'bottom'", '화면 상단 또는 하단'],
  ['leftAddon', 'ReactNode', '—', '장식용 아이콘. Toast.Icon 또는 외부 SVG를 사용할 수 있어요.'],
  ['button', 'ReactNode', '—', '하단 전용 액션. position="top"에서는 타입으로 제한해요.'],
  ['duration', 'number', '3000 / 버튼이 있으면 5000', '자동 닫힘 시간(ms). 0 이하는 자동 닫힘을 사용하지 않아요.'],
  ['dismissible', 'boolean', 'false', '접근성 이름이 있는 닫기 버튼 표시'],
  ['topOffset / bottomOffset', 'number', '20', '화면 가장자리와의 여백(px). 안전 영역을 추가하고 음수는 0으로 적용해요.'],
  ['aria-live', "'polite' | 'assertive'", "'polite'", '라이브 영역의 읽기 우선순위. 각각 status / alert 역할을 사용해요.'],
  ['onExited', '() => void', '—', '닫힘 애니메이션을 마친 뒤 호출해요.'],
  ['portalContainer', 'HTMLElement | null', 'document.body', '렌더링할 DOM 부모. null도 body를 사용해요.'],
  ['className / style', 'string / CSSProperties', '—', '토스트 메시지 박스의 스타일'],
];
export function Api() {
  return <div className="toast-doc toast-doc-stack">
    <p className="toast-doc-intro">Toast는 포털로 화면에 표시되고, 열릴 때 초점을 이동하지 않아요. 자동 닫힘과 사용자 닫기는 onClose에서 상태를 갱신하는 방식이에요.</p>
    <pre className="toast-doc-code"><code>{`import { Toast } from './components/toast';
import type { ToastProps, ToastPosition, ToastCloseReason,
  ToastButtonProps, ToastIconProps } from './components/toast';

<Toast open={open} position="bottom" text="상담 메모를 저장했어요"
  leftAddon={<Toast.Icon kind="success" />}
  duration={5000} dismissible
  onClose={(reason) => setOpen(false)}
  onExited={() => console.log('닫힘 완료')}
/>`}</code></pre>
    <div><h3 className="toast-doc-label">ToastProps</h3><div className="toast-doc-table-wrap" tabIndex={0} role="region" aria-label="ToastProps 속성 표"><table className="toast-doc-table"><thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead><tbody>{rows.map(([name, type, fallback, detail]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{fallback}</code></td><td>{detail}</td></tr>)}</tbody></table></div></div>
    <ul className="toast-doc-guidelines">
      <li><strong>Toast.Button · ToastButtonProps</strong><p>기본 button 속성을 받아요. 기본 type은 button이며, onClick에서 실제 액션과 닫기를 처리하세요. 버튼 클릭만으로 자동으로 닫지는 않아요.</p></li>
      <li><strong>Toast.Icon · ToastIconProps</strong><p>kind?: 'success' | 'warning' | 'info'. 기본은 success이며, 고정된 아이콘을 Bibbidi 토큰으로 표시해요.</p></li>
      <li><strong>타이머와 콜백</strong><p>마우스 호버, 내부 키보드 초점, 드래그와 숨겨진 탭에서는 타이머를 정지해요. text 또는 duration을 바꾸면 새 시간으로 시작해요. 직접 open=false로 닫을 때 onClose를 중복 호출하지 않아요.</p></li>
    </ul>
    <p className="toast-doc-note">TDS의 higherThanCTA와 Toast.Lottie는 제공하지 않아요. CTA 간격은 bottomOffset으로, 사용자 애니메이션은 leftAddon의 ReactNode로 구성하세요. 자동 큐, 앱 브릿지, useToast 훅은 포함하지 않아요. 메시지를 다시 띄울 때는 새 열림 상태나 새 key를 사용하세요.</p>
  </div>;
}

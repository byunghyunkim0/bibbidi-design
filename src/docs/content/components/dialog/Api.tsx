const common = [
  ['open', 'boolean', '필수', '표시 상태. 외부에서 관리해요.'],
  ['onClose', '() => void', '필수', '배경·Escape로 닫기를 요청할 때 호출. open을 false로 갱신하세요.'],
  ['title', 'ReactNode', '필수', '접근성 이름에 연결하는 제목. Title로 감싸서 사용해요.'],
  ['description', 'ReactNode', '—', '선택적인 설명. aria-describedby로 자동 연결해요.'],
  ['children', 'ReactNode', '—', '스크롤 본문에 추가할 내용'],
  ['closeOnDimmerClick', 'boolean', 'true', '배경에서 누르고 떼었을 때 닫기 요청'],
  ['closeOnEscape', 'boolean', 'true', 'Escape로 닫기 요청. 브라우저 history에는 관여하지 않아요.'],
  ['portalContainer', 'HTMLElement | null', 'document.body', 'DOM 렌더링 위치. null도 body를 사용해요.'],
  ['onEscape / onDimmerClick', '() => void', 'onClose', 'Escape·배경 닫기 정책을 각각 연결해요. 닫기 허용 속성이 우선해요.'],
  ['returnFocusRef / fallbackFocusRef', 'RefObject<HTMLElement | null>', '열기 전 활성 요소 / 없음', '초점 복귀 대상과 사라지거나 비활성인 대상의 대체 컨트롤.'],
  ['initialFocusRef', 'RefObject<HTMLElement | null>', '첫 번째 활성 액션', '열릴 때 초점을 줄 내부 요소. 취소 슬롯을 먼저 탐색해요.'],
  ['onEntered / onExited', '() => void', '—', '열림 / 닫힘 애니메이션 완료. 전환 중 언마운트하면 호출하지 않아요.'],
  ['aria-labelledby / aria-describedby', 'string', '자동 연결', '제목 연결 재정의 / 추가 설명 ID. 설명 슬롯은 함께 연결해요.'],
  ['className / style / id', '기본 dialog 속성', '—', '전체 화면을 덮는 dialog 요소의 스타일과 식별자'],
];
function PropsTable({ title, rows }: { title: string; rows: string[][] }) {
  return <div><h3 className="dialog-doc-label">{title}</h3><div className="dialog-doc-table-wrap" tabIndex={0} role="region" aria-label={`${title} 속성 표`}><table className="dialog-doc-table"><thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead><tbody>{rows.map(([name, type, fallback, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{fallback}</code></td><td>{description}</td></tr>)}</tbody></table></div></div>;
}
export function Api() {
  return <div className="dialog-doc dialog-doc-stack">
    <p className="dialog-doc-intro">AlertDialog와 ConfirmDialog는 같은 Dialog 기반을 사용해요. Button 슬롯의 핸들러와 open 상태를 명시적으로 연결하세요.</p>
    <pre className="dialog-doc-code"><code>{`import { Dialog, AlertDialog, ConfirmDialog } from './components/dialog';
import type { DialogProps, AlertDialogProps, ConfirmDialogProps
} from './components/dialog';

// 별도 이름 또는 Dialog.Alert / Dialog.Confirm으로 사용할 수 있어요.
<AlertDialog open={open} onClose={close}
  title={<AlertDialog.Title>상담 요청을 받았어요</AlertDialog.Title>}
  alertButton={<AlertDialog.AlertButton onClick={close}>확인</AlertDialog.AlertButton>}
/>

// 직접 조합할 때는 actions를 제공해요.
<Dialog open={open} onClose={close}
  title={<Dialog.Title>상담 내용을 확인해주세요</Dialog.Title>}
  description={<Dialog.Description>일정과 장소를 확인해요.</Dialog.Description>}
  actions={<div><Button onClick={close}>확인</Button></div>}
/>`}</code></pre>
    <PropsTable title="공통 속성 · DialogProps" rows={[...common, ['actions', 'ReactNode', 'Dialog에서 필수', '하단 고정 액션. 각 버튼을 div로 감싸면 너비와 줄바꿈을 자동 조절해요.']]} />
    <PropsTable title="AlertDialogProps" rows={[
      ['상속', "Omit<DialogProps, 'actions'>", '—', '공통 속성을 사용하며 기본 role은 alertdialog예요.'],
      ['alertButton', 'ReactNode', '필수', '단일 확인 버튼. AlertDialog.AlertButton을 사용해요.'],
    ]} />
    <PropsTable title="ConfirmDialogProps" rows={[
      ['상속', "Omit<DialogProps, 'actions'>", '—', '공통 속성을 사용하며 기본 role은 dialog예요.'],
      ['cancelButton', 'ReactNode', '필수', '먼저 배치되는 취소 버튼'],
      ['confirmButton', 'ReactNode', '필수', '뒤에 배치되는 실행 버튼'],
    ]} />
    <PropsTable title="하위 컴포넌트" rows={[
      ['Title', '기본 h2 속성', 'h2 · t4', 'Dialog / AlertDialog / ConfirmDialog에서 제공해요.'],
      ['Description', '기본 p 속성', 'p · t6', '줄바꿈을 유지하는 설명. 여러 문단은 description 슬롯에서 별도로 조합하세요.'],
      ['AlertButton', 'ButtonProps', 'large · primary · fill', 'AlertDialog의 확인 버튼. 너비는 block으로 고정돼요.'],
      ['CancelButton', 'ButtonProps', 'large · dark · weak', 'ConfirmDialog의 취소 버튼. 너비는 block으로 고정돼요.'],
      ['ConfirmButton', 'ButtonProps', 'large · primary · fill', 'ConfirmDialog의 실행 버튼. color="danger" 등 Button 속성을 사용할 수 있어요.'],
    ]} />
    <p className="dialog-doc-note">open, ref, onCancel, onClose의 네이티브 동작은 내부에서 관리해요. form method="dialog"나 직접 dialog.close()를 호출하는 대신 외부 open 상태를 갱신하세요. TDS의 closeOnBackEvent는 제공하지 않으며 브라우저 뒤로가기는 화면의 라우팅에서 처리해요. Title·Description의 스타일은 표준 className과 style로 조정할 수 있어요.</p>
  </div>;
}

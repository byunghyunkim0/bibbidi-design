import { PropsTable } from '../panel/PropsTable';

export function Api() {
  return <div className="panel-doc">
    <pre className="panel-doc-code"><code>{`import { PanelOverlay } from './components/panel-overlay';
import type {
  PanelOverlayProps, PanelOverlayPlacement,
} from './components/panel-overlay';`}</code></pre>
    <PropsTable label="PanelOverlay 속성" rows={[
      ['open', 'boolean', '필수', '외부에서 관리하는 열림 상태'],
      ['onClose', '() => void', '필수', 'Escape·바깥 클릭의 닫기 요청. 실제 open 변경과 취소 확인은 사용처가 담당해요.'],
      ['children', 'ReactNode', '필수', 'Panel 또는 form으로 감싼 Panel. 처음에는 상위 모달이 열린 뒤 마운트해 하위 모달의 표시 순서를 보장해요.'],
      ['aria-label / aria-labelledby', 'string', '둘 중 하나 필수', '레이어의 접근 가능한 이름'],
      ['placement', "'side' | 'fullscreen'", 'side', '우측 패널 또는 전체 화면. 전환 시 본문을 다시 마운트하지 않아요.'],
      ['closeOnEscape', 'boolean', 'true', 'Escape로 닫기 요청을 보낼지 여부'],
      ['closeOnDimmerClick', 'boolean', 'true', '바깥에서 누르고 바깥에서 뗀 경우 닫기 요청. fullscreen에서는 적용되지 않아요.'],
      ['initialFocusRef', 'RefObject<HTMLElement | null>', '첫 조작 요소', '열 때 초점을 받을 내부 요소'],
      ['returnFocusRef', 'RefObject<HTMLElement | null>', '열기 전 요소', '닫힌 뒤 돌아갈 트리거'],
      ['fallbackFocusRef', 'RefObject<HTMLElement | null>', '—', '원래 트리거가 없거나 사용할 수 없을 때 복귀할 요소'],
      ['restoreFocus', 'boolean', 'true', '닫힌 뒤 초점 복귀. 병렬 패널 전환 등 화면이 복귀를 직접 관리하면 false로 설정해요.'],
      ['portalContainer', 'HTMLElement | null', 'document.body', '포털 대상. 열린 동안 동일한 컨테이너를 유지하세요.'],
      ['scrollContainer', 'HTMLElement | null', '—', 'body와 함께 잠글 별도 스크롤 영역. 열린 동안 동일한 요소를 유지하세요.'],
      ['onEntered / onExited', '() => void', '—', '진입·퇴장 애니메이션 이후 호출'],
      ['className / style / 이벤트', '표준 dialog 속성', '—', 'dialog에 전달해요. 루트 ref는 공개하지 않으며 초점용 ref 속성을 사용해요.'],
    ]} />
    <p>open은 외부 상태를 따르며 onClose는 닫기 요청 콜백이에요. 네이티브 close·cancel 이벤트와 role·aria-modal은 내부에서 관리해요. 그 외 표준 dialog 속성과 이벤트를 지원해요. 키보드·포인터 이벤트에서 preventDefault를 호출하면 해당 내부 처리를 건너뛰어요. 우측 패널 너비는 <code>--layout-width-detail</code>을 사용해요.</p>
  </div>;
}

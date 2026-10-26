const rows = [
  ['open', 'boolean', '필수', '표시 여부. 외부에서 상태를 관리해요.'],
  ['onClose', '() => void', '필수', '닫기 요청. open을 false로 바꾸세요.'],
  ['header / headerDescription', 'ReactNode', '—', '제목과 설명. 자동으로 접근성 이름과 설명에 연결해요.'],
  ['headerActions', 'ReactNode', '—', '제목 옆 보조 액션. IconButton 등을 전달해요.'],
  ['scrollContainer', 'HTMLElement | null', '—', '문서 body와 함께 잠글 서비스 스크롤 영역.'],
  ['returnFocusRef', 'RefObject<HTMLElement | null>', '열기 전 활성 요소', '종료 후 돌아갈 컨트롤.'],
  ['children / cta', 'ReactNode', '—', '스크롤할 본문과 고정 하단 영역.'],
  ['draggable', 'boolean', 'true', '핸들·제목·빈 영역을 아래로 끌어 닫아요. 스크롤 본문은 맨 위에서 시작한 경우에만 움직여요.'],
  ['disableChildrenDragging', 'boolean', 'false', 'true이면 핸들에서만 드래그해요. 조작 가능한 자식 요소는 항상 드래그에서 제외돼요.'],
  ['hasTextField', 'boolean', 'false', '입력이 있을 때 Visual Viewport에 따라 키보드 위 표시 영역을 조정해요.'],
  ['maxHeight', 'number', '화면 높이 − 24px', '패널 최대 높이(px). 사용 가능한 표시 영역 안으로 제한돼요.'],
  ['closeOnDimmerClick', 'boolean', 'true', '배경에서 누르고 떼면 닫기를 요청해요.'],
  ['closeOnBackdrop', 'boolean', 'true', '기존 이름을 위한 별칭. closeOnDimmerClick이 우선해요.'],
  ['animation', 'boolean', 'true', '등장·종료 모션. 모션 줄이기 설정에서는 생략해요.'],
  ['onEntered / onExited', '() => void', '—', '각각 등장 완료 후, 종료 완료·모달 해제 후 호출돼요.'],
  ['closeOnEscape', 'boolean', 'true', 'Escape 키로 닫기를 요청해요.'],
  ['aria-label / aria-labelledby / aria-describedby', 'string', '자동 연결', '기본 이름·설명 연결을 재정의해요. 제목이 없으면 구체적인 이름을 제공하세요.'],
];
export function Api() {
  return <div className="bottom-sheet-doc">
    <pre className="bottom-sheet-doc-code"><code>{`import { BottomSheet } from './components/bottom-sheet';
import type { BottomSheetProps, BottomSheetSelectProps } from './components/bottom-sheet';`}</code></pre>
    <div className="bottom-sheet-doc-table-wrap" tabIndex={0} role="region" aria-label="BottomSheet 속성 표"><table className="bottom-sheet-doc-table"><thead><tr><th>속성</th><th>타입</th><th>기본값</th><th>설명</th></tr></thead><tbody>{rows.map(([name, type, value, detail]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td>{value}</td><td>{detail}</td></tr>)}</tbody></table></div>
    <p>className, style, id 등 표준 dialog 속성을 전달할 수 있어요. open과 닫기 동작, ref는 컴포넌트가 관리해요. 닫혀 있어도 자식 상태는 유지돼요. form의 method="dialog" 대신 onClose와 같은 상태 변경 함수를 사용하세요.</p>
    <ul className="bottom-sheet-doc-guidelines">
      <li><strong>Header / HeaderDescription</strong><p>각각 h2와 p의 표준 속성을 받아요.</p></li>
      <li><strong>CTA / DoubleCTA</strong><p>CTA는 ButtonProps를 받고 너비를 채워요. DoubleCTA는 필수 ReactNode 속성 leftButton, rightButton을 같은 너비로 배치해요. 버튼은 자동으로 닫지 않아요. 저장 실패·요청 중 상태는 호출부에서 loading·disabled와 닫기 속성으로 제어해요.</p></li>
      <li><strong>Select</strong><p>options: {'{ name: string; value: string; disabled?: boolean }[]'}, onChange: (value: string) =&gt; void, aria-label: string은 필수예요. value?: string으로 선택값을 전달하고 각 항목의 value는 고유하게 지정하세요. 공용 Checkbox의 라디오 모드를 사용하며 선택만으로 시트가 닫히지는 않아요.</p></li>
    </ul>
  </div>;
}

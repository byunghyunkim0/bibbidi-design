const tables = [
  { title: 'PopoverProps', rows: [
    ['trigger (필수)', "ReactElement<ComponentPropsWithRef<'button'>>", '—', '버튼 속성과 ref를 실제 DOM에 전달하는 버튼 요소'],
    ['title (필수)', 'string', '—', '화면에 표시하고 패널의 접근 가능한 이름으로 사용할 제목'],
    ['description', 'ReactNode', '—', '제목 아래 보충 설명. 패널의 aria-describedby와 연결'],
    ['children / footer', 'ReactNode', '—', '추가 콘텐츠 / 하단 동작. 전달한 영역만 표시'],
    ['open', 'boolean', '—', '제어형 열림 상태. onOpenChange와 함께 사용'],
    ['defaultOpen', 'boolean', 'false', '비제어형의 초기 열림 상태'],
    ['onOpenChange', '(open: boolean) => void', '—', '트리거·닫기·바깥 클릭·Escape 등으로 열림이 변경될 때 요청'],
    ['placement', 'PopoverPlacement', 'bottom', 'top·bottom·left·right와 선택적인 -start·-end 조합'],
    ['width', 'number', '320', 'px 기준 너비. 200px 이상으로 보정 후 화면 너비 − 16px 이내로 제한'],
    ['offset', 'number', '8', '트리거와 패널 간격(px). 음수는 0, 유효하지 않은 값은 8로 보정'],
    ['disabled', 'boolean', 'false', '트리거를 비활성화하고 패널 표시를 막음. 트리거 자체의 disabled·aria-disabled도 반영'],
    ['initialFocusRef', 'RefObject<HTMLElement | null>', '—', '열 때 초점을 받을 패널 내부 요소. 생략하거나 외부 요소면 패널에 초점'],
    ['className / style', 'string / CSSProperties', '—', '패널의 클래스·스타일. 계산한 너비·위치·최대 높이는 우선 적용'],
  ] },
  { title: 'PopoverCloseProps', rows: [
    ['children', 'ReactNode', '—', '버튼의 이름'],
    ['onClick', 'MouseEventHandler<HTMLButtonElement>', '—', '닫기 전에 실행. preventDefault()로 닫힘 방지'],
    ['size / color / variant / display', 'Button의 동일 속성', 'Button 기본값', '기존 Button의 크기·색상·변형·너비 사용'],
    ['disabled / loading', 'boolean', 'false', '비활성·로딩 중에는 실행과 닫힘 차단'],
    ['ref / className / style', 'Button의 동일 속성', '—', '닫기 버튼의 DOM 참조·클래스·스타일'],
  ] },
];

export function Api() {
  return <div className="popover-doc popover-doc-stack">
    <p className="popover-doc-intro">Popover와 Popover.Close를 내보내요. Root는 트리거와 패널을 연결하고, Close는 내부에서 사용할 수 있는 Button이에요. 트리거의 기존 onClick을 먼저 실행하며 이벤트를 취소하면 열림·닫힘을 실행하지 않아요. 패널의 닫기 아이콘은 기본 제공돼요.</p>
    <pre className="popover-doc-code"><code>{`import { Popover } from './components/popover';
import type { PopoverProps, PopoverCloseProps,
  PopoverPlacement } from './components/popover';

<Popover title="예산 안내"
  description="전체 예산에서 결제 완료 금액을 제외해요."
  trigger={<Button size="medium">예산 안내</Button>}
  placement="bottom-start" width={320}
  footer={<Popover.Close size="small">확인했어요</Popover.Close>}
>
  <p>아직 결제하지 않은 예약금은 차감하지 않아요.</p>
</Popover>`}</code></pre>
    {tables.map(({ title, rows }) => <div key={title}><h3 className="popover-doc-label">{title}</h3>
      <div className="popover-doc-table-wrap" role="region" aria-label={`${title} 속성 표`} tabIndex={0}><table className="popover-doc-table">
        <thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
        <tbody>{rows.map(([name, type, defaultValue, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{defaultValue}</code></td><td>{description}</td></tr>)}</tbody>
      </table></div></div>)}
    <p className="popover-doc-note">PopoverPlacement는 12가지 위치의 문자열 유니온이에요. 패널은 네이티브 popover="auto"를 사용하며 별도 모달 배경·스크롤 잠금·초점 가두기를 적용하지 않아요. Close의 type은 button으로 고정돼요. 폼 제출이 필요하면 별도의 submit 버튼에서 검증 후 제어형 open을 닫으세요.</p>
  </div>;
}

import { Popover, type PopoverPlacement } from '../../../../components/popover';
import { Button } from '../../../../components/button';
import { Preview } from '../../../components/Preview';

export function Placement() {
  return <div className="popover-doc popover-doc-stack">
    <p className="popover-doc-intro">기본 위치는 bottom이에요. top·bottom·left·right에 start·end 정렬을 조합해 12가지 위치를 사용할 수 있어요. 정렬을 생략하면 트리거 중앙에 맞춰요. start·end는 위아래 배치에서는 왼쪽·오른쪽, 좌우 배치에서는 위·아래를 뜻해요.</p>
    <Preview title="Placement" caption="트리거를 기준으로 패널 위치가 정해져요">
      <div className="popover-doc-placement-grid">{(['top', 'left', 'right', 'bottom'] as PopoverPlacement[]).map((placement) => <Popover key={placement} placement={placement} width={240}
        title={`${placement} 위치 안내`} description="선택한 방향의 공간이 부족하면 더 넓은 반대편으로 펼쳐져요."
        trigger={<Button size="medium" variant="weak" color="dark">{placement}</Button>} footer={<Popover.Close size="small">확인</Popover.Close>} />)}</div>
    </Preview>
    <pre className="popover-doc-code"><code>{`<Popover title="예약 상세" placement="bottom-end" offset={8}
  trigger={<Button>예약 상세</Button>}>
  <p>방문 시간과 준비물을 확인해요.</p>
</Popover>`}</code></pre>
    <ul className="popover-doc-guidelines">
      <li><strong>화면 안에 표시되는 것을 우선해요.</strong><p>지정한 방향에 공간이 부족하고 반대편이 더 넓으면 방향을 뒤집어요. 화면 가장자리에서는 위치를 이동하고, 위아래 여유 공간에 맞춰 높이를 제한해요. 가장자리 여백은 8px이에요.</p></li>
      <li><strong>트리거 위치의 변화를 따라가요.</strong><p>창 크기, 스크롤, 트리거·패널 크기가 바뀌면 위치를 다시 계산해요. 좁은 영역에서는 top·bottom을 우선 사용하고, 긴 내용은 패널 내부에서 스크롤해요.</p></li>
    </ul>
  </div>;
}

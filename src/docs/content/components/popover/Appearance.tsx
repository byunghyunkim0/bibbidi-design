import { Popover } from '../../../../components/popover';
import { Button } from '../../../../components/button';
import { tokenValue, typographyToken } from '../../../lib/token-values';

export function Appearance() {
  const title = typographyToken('--typography-t5-medium');
  const body = typographyToken('--typography-t6');
  const description = typographyToken('--typography-t7');
  return <div className="popover-doc popover-doc-stack">
    <p className="popover-doc-intro">흰색 패널과 중립 테두리·그림자로 배경에서 구분해요. 제목과 본문은 Ink, 보충 설명은 neutral-muted를 사용하며, 주요 확인 동작에는 Gold 버튼을 배치해요. 별도의 배경 가림막과 화살표 장식은 사용하지 않아요.</p>
    <div className="popover-doc-widths">{[240, 320, 400].map((width) => <Popover key={width} title={`${width}px 패널`} width={width} trigger={<Button size="medium" variant="weak" color="dark">{width}px</Button>}
      description="내용의 길이와 필요한 조작 공간에 맞춰 너비를 선택해요." footer={<Popover.Close size="small">확인</Popover.Close>}><p>화면보다 넓어지면 양 끝의 여백을 확보하도록 너비를 줄여요.</p></Popover>)}</div>
    <div className="popover-doc-table-wrap" role="region" aria-label="Popover 스타일 규격" tabIndex={0}><table className="popover-doc-table">
      <thead><tr><th scope="col">요소</th><th scope="col">규격</th><th scope="col">사용 기준</th></tr></thead><tbody>
        <tr><th scope="row">너비</th><td>기본 320px · 최소 요청값 200px</td><td>실제 너비는 화면 너비 − 16px 이내</td></tr>
        <tr><th scope="row">안쪽 여백</th><td>20px</td><td>제목·설명·본문·하단 동작의 공통 좌우 정렬</td></tr>
        <tr><th scope="row">모서리</th><td><code>--radius-lg</code> · {tokenValue('--radius-lg')}</td><td>다른 패널과 같은 둥근 모서리</td></tr>
        <tr><th scope="row">제목</th><td><code>t5-medium</code> · {title.size}px / {title.weight}</td><td>패널의 목적을 짧게 표현</td></tr>
        <tr><th scope="row">본문</th><td><code>t6</code> · {body.size}px / {body.weight}</td><td>추가 정보와 간단한 조작</td></tr>
        <tr><th scope="row">설명</th><td><code>t7</code> · {description.size}px / {description.weight}</td><td>제목 아래 보충 정보</td></tr>
        <tr><th scope="row">세로 간격</th><td>설명 8px · 본문 16px · 하단 20px</td><td>해당 영역이 있을 때 위쪽에 적용</td></tr>
        <tr><th scope="row">트리거와 간격</th><td>기본 8px</td><td><code>offset</code>으로 조절</td></tr>
      </tbody></table></div>
    <p className="popover-doc-note">높이는 내용에 맞춰 늘어나며 화면에 들어오지 않으면 패널 내부가 스크롤돼요. 작은 화면에서는 너비를 자동으로 줄이지만 Bottom Sheet로 바뀌지는 않아요. 입력 항목이 많으면 별도의 화면이나 Bottom Sheet를 선택하세요.</p>
  </div>;
}

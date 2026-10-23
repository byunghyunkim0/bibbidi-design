import { ListRow } from '../../../../components/list-row';
import { typographyToken } from '../../../lib/token-values';

export function Texts() {
  const title = typographyToken('--typography-t6-medium');
  const secondary = typographyToken('--typography-t7');
  return <div className="list-row-doc list-row-doc-stack">
    <p className="list-row-doc-intro">Texts의 top은 항목 이름, middle과 bottom은 보충 정보예요. 1~3단으로 구성하고, 각 텍스트는 길이에 따라 줄바꿈돼요. 정보 단계 수가 실제 화면의 줄 수를 제한하지는 않아요.</p>
    <div className="list-row-doc-surface">
      <ListRow border="none" contents={<ListRow.Texts top="예식 정보" />} />
      <ListRow contents={<ListRow.Texts top="웨딩홀 투어" bottom="10월 31일 토요일 · 오후 2시" />} />
      <ListRow contents={<ListRow.Texts top="스튜디오 촬영" middle="11월 7일 토요일 · 오전 10시" bottom="의상과 소품을 미리 준비해 주세요" />} />
      <ListRow contents={<ListRow.Texts top="촬영 계약금" bottom="결제일 기준" />} right={<ListRow.Texts align="right" top="300,000원" bottom="결제 완료" />} />
    </div>
    <div className="list-row-doc-table-wrap" role="region" aria-label="텍스트 위계" tabIndex={0}><table className="list-row-doc-table">
      <thead><tr><th scope="col">역할</th><th scope="col">토큰</th><th scope="col">현재 크기 / 굵기</th></tr></thead>
      <tbody><tr><th scope="row">항목 이름 · top</th><td><code>t6-medium / fg-neutral</code></td><td>{title.size}px / {title.weight}</td></tr>
        <tr><th scope="row">설명 · middle, bottom</th><td><code>t7 / fg-neutral-muted</code></td><td>{secondary.size}px / {secondary.weight}</td></tr></tbody>
    </table></div>
    <p className="list-row-doc-note">제목은 Ink, 설명은 neutral-muted로 구분해요. 오른쪽 금액·날짜는 align="right"로 정렬하고 짧게 유지해요. 중요한 이름이나 금액을 임의로 생략하지 않아요.</p>
  </div>;
}

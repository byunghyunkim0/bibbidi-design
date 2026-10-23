import { tokenValue } from '../../../lib/token-values';
import { layoutTypes } from './layout-data';

export function Types() {
  return <div className="layout-doc layout-doc-stack">
    <p className="layout-doc-intro">Bibbidi는 읽고 탐색하는 Content, 할 일과 일정을 다루는 Workspace, 가입과 입력을 마치는 Focus로 구분해요. 화면 전체의 너비를 동일하게 늘리기보다 사용자가 해야 할 일에 맞춰 선택해요.</p>
    <div className="layout-doc-type-grid">{layoutTypes.map((type) => <article key={type.id} className="layout-doc-type-card"><span className="layout-doc-eyebrow">{type.name.toUpperCase()}</span><h3>{type.label}</h3><p>{type.description}</p><strong>최대 {tokenValue(type.token)}</strong></article>)}</div>
    <ul className="layout-doc-guidelines">
      <li><strong>콘텐츠형은 읽기와 탐색을 구분해요.</strong><p>서비스 소개 본문은 content 너비를 사용해요. 로드맵처럼 여러 선택지를 살펴보는 화면과 큰 이미지 구간은 wide 너비로 확장할 수 있어요. 배경은 화면 전체를 채워도, 텍스트는 컨테이너 안에 정렬해요.</p></li>
      <li><strong>관리형은 작업 영역을 먼저 확보해요.</strong><p>체크리스트·캘린더는 wide 너비를 기준으로 목록이나 달력을 크게 배치해요. 선택한 항목의 상세와 추천 정보는 보조 영역에 두고, 공간이 줄어들면 순서를 바꾸거나 별도 레이어로 열어요.</p></li>
      <li><strong>집중형은 좁은 본문에 하나의 완료 행동을 둬요.</strong><p>약관 동의와 입력 폼은 focus 너비를 사용해요. 로그인은 데스크톱에서 소개와 로그인 영역을 나란히 두되, 로그인 행동 영역 자체는 {tokenValue('--layout-width-login-form')} 이내로 유지해요.</p></li>
    </ul>
    <p className="layout-doc-note">이 문서는 Bibbidi의 화면 구성 기준이에요. SEED의 Contents·Dashboard 구분을 참고하고 Focus를 추가했어요. 서비스의 기존 화면에 이 규칙이 자동 적용되지는 않아요.</p>
  </div>;
}

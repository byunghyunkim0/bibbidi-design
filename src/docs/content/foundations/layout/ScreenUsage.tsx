import { tokenValue } from '../../../lib/token-values';

export function ScreenUsage() {
  const rows = [
    ['랜딩', '/landing', 'Content', `본문 ${tokenValue('--layout-width-content')}, 소개 이미지 구간은 ${tokenValue('--layout-width-wide')}까지 확장`, '소개 → 서비스 예시 → 시작하기의 1열 흐름'],
    ['로드맵', '/preparation', 'Content · 탐색 확장', `최대 ${tokenValue('--layout-width-wide')}. 카테고리 → 단계 → 할 일 선택`, '가로 카테고리 탭과 단계별 펼침. 선택 후 원래 위치를 유지해요.'],
    ['체크리스트', '/checklist', 'Workspace', `최대 ${tokenValue('--layout-width-wide')}. 목록 우선, 넓은 화면에서 카테고리·상세 병렬 배치`, '카테고리 탭 + 목록. 상세·작성은 별도 레이어로 열어요.'],
    ['캘린더', '/calendar', 'Workspace', `최대 ${tokenValue('--layout-width-wide')}. 넓은 달력 + 날짜를 정할 일·추천`, '달력 → 선택 날짜 일정 → 날짜를 정할 일 → 추천'],
    ['로그인', '/login', 'Focus · 소개 병렬', `소개와 로그인 영역 전체 ${tokenValue('--layout-width-auth')}, 로그인 영역 ${tokenValue('--layout-width-login-form')}`, '로그인 행동을 우선하고 서비스 소개는 보조로 배치해요.'],
    ['가입 마무리', '/onboarding', 'Focus', `최대 ${tokenValue('--layout-width-focus')}의 중앙 정렬 1열`, '약관과 동의 버튼을 순서대로 배치하고, 버튼이 내용을 가리지 않게 해요.'],
  ];
  return <div className="layout-doc layout-doc-stack">
    <p className="layout-doc-intro">현재 서비스의 화면 목적에 맞춘 적용 기준이에요. 같은 전역 탐색을 공유해도 본문 너비와 상세 표시 방식은 화면별로 다르게 구성해요.</p>
    <div className="layout-doc-table-wrap" tabIndex={0} role="region" aria-label="서비스 화면별 레이아웃"><table className="layout-doc-table layout-doc-screen-table"><thead><tr><th scope="col">화면</th><th scope="col">유형</th><th scope="col">데스크톱</th><th scope="col">모바일</th></tr></thead><tbody>{rows.map(([screen, path, type, desktop, mobile]) => <tr key={path}><th scope="row">{screen}<code className="layout-doc-route">{path}</code></th><td>{type}</td><td>{desktop}</td><td>{mobile}</td></tr>)}</tbody></table></div>
    <p className="layout-doc-note">루트 경로 /는 로드맵 또는 캘린더로 연결될 수 있으므로 실제 도착 화면의 레이아웃을 따라요. 상세·작성은 현재 화면의 선택 상태나 레이어로 열 수 있으며, 이 문서가 별도 상세 라우트를 요구하지는 않아요.</p>
  </div>;
}

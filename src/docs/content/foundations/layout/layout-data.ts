import { tokenValue } from '../../../lib/token-values';

export function layoutNumber(token: string) {
  const value = tokenValue(token);
  if (!/^\d+(?:px)?$/.test(value)) throw new Error(`Unsupported layout token: ${token} (${value})`);
  return Number(value.replace('px', ''));
}
export const layoutTokens = [
  ['--layout-width-content', '읽기 중심 본문의 최대 너비'],
  ['--layout-width-wide', '로드맵·체크리스트·캘린더의 최대 너비'],
  ['--layout-width-auth', '로그인 소개와 로그인 영역의 전체 최대 너비'],
  ['--layout-width-focus', '약관 동의·집중형 폼의 최대 너비'],
  ['--layout-width-login-form', '로그인 행동 영역의 최대 너비'],
  ['--layout-width-category', '넓은 화면의 카테고리 영역 너비'],
  ['--layout-width-detail', '고정 상세 패널 너비'],
  ['--layout-width-main-min', '상세 패널을 고정할 때 확보할 본문 최소 너비'],
  ['--layout-breakpoint-md', '태블릿 배치의 시작 폭'],
  ['--layout-breakpoint-lg', '데스크톱 배치의 시작 폭'],
  ['--layout-breakpoint-xl', '카테고리·목록·상세의 3열 배치 시작 폭'],
  ['--layout-margin-mobile', '모바일 페이지의 최소 좌우 여백'],
  ['--layout-margin-tablet', '태블릿 페이지의 최소 좌우 여백'],
  ['--layout-margin-desktop', '데스크톱 페이지의 최소 좌우 여백'],
  ['--layout-gutter-mobile', '모바일 그리드 간격'],
  ['--layout-gutter-desktop', '태블릿·데스크톱 그리드 간격'],
  ['--layout-columns-mobile', '모바일 설계 그리드 컬럼 수'],
  ['--layout-columns-tablet', '태블릿 설계 그리드 컬럼 수'],
  ['--layout-columns-desktop', '데스크톱 설계 그리드 컬럼 수'],
] as const;

export function layoutAt(width: number) {
  const desktop = width >= layoutNumber('--layout-breakpoint-lg');
  const tablet = width >= layoutNumber('--layout-breakpoint-md');
  const device = desktop ? 'desktop' : tablet ? 'tablet' : 'mobile';
  return {
    device,
    label: desktop ? '데스크톱' : tablet ? '태블릿' : '모바일',
    margin: layoutNumber(`--layout-margin-${device}`),
    gutter: layoutNumber(`--layout-gutter-${tablet ? 'desktop' : 'mobile'}`),
    columns: layoutNumber(`--layout-columns-${device}`),
  };
}
export const layoutTypes = [
  { id: 'content', name: 'Content', label: '콘텐츠형', token: '--layout-width-content', description: '소개와 설명을 읽는 흐름을 만들어요. 본문을 중앙에 모으고, 이미지는 필요한 구간에서 넓게 보여줘요.' },
  { id: 'workspace', name: 'Workspace', label: '관리형', token: '--layout-width-wide', description: '목록을 살펴보고 선택·변경하는 화면이에요. 중요한 작업 영역을 넓게 두고, 상세는 공간에 따라 분리해요.' },
  { id: 'focus', name: 'Focus', label: '집중형', token: '--layout-width-focus', description: '가입과 입력처럼 한 가지 일을 마치는 화면이에요. 좁은 1열에 설명·입력·완료 행동을 순서대로 배치해요.' },
] as const;
export type LayoutType = (typeof layoutTypes)[number]['id'];

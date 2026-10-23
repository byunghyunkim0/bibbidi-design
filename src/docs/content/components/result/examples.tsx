import { CalendarCheck, Heart, Search, WifiOff } from 'lucide-react';

export const scenarios = {
  success: { label: '완료', title: '상담 신청을 보냈어요', description: '신청 내역에서 상담 일정과\n업체의 답변을 확인할 수 있어요.', action: '신청 내역 보기', response: '신청 내역으로 이동하는 동작을 실행했어요.' },
  error: { label: '오류', title: '목록을 불러오지 못했어요', description: '연결 상태를 확인한 뒤\n다시 시도해 주세요.', action: '다시 시도하기', response: '목록을 다시 불러왔어요.' },
  empty: { label: '빈 상태', title: '아직 찜한 공간이 없어요', description: '마음에 드는 공간을 찜하면\n여기에서 함께 비교할 수 있어요.', action: '공간 둘러보기', response: '공간 목록으로 이동하는 동작을 실행했어요.' },
  noResults: { label: '검색 결과 없음', title: '조건에 맞는 공간이 없어요', description: '지역이나 예상 인원을 바꾸면\n다른 공간을 찾을 수 있어요.', action: '검색 조건 바꾸기', response: '검색 조건을 수정하는 동작을 실행했어요.' },
};

export type Scenario = keyof typeof scenarios;

export function ResultFigure({ scenario }: { scenario: Scenario }) {
  const Icon = { success: CalendarCheck, error: WifiOff, empty: Heart, noResults: Search }[scenario];
  return <span className="result-doc-figure" data-scenario={scenario}><Icon size={36} strokeWidth={1.6} /></span>;
}

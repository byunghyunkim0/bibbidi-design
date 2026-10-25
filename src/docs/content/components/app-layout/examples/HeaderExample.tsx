import { useState } from 'react';
import { AppLayout } from '../../../../../components/app-layout';
import type { AppLayoutHeaderPosition, AppLayoutHeaderTone, AppLayoutScroll } from '../../../../../components/app-layout';
import { PageContainer } from '../../../../../components/page-container';
import { ListRow } from '../../../../../components/list-row';
import { TextField } from '../../../../../components/text-field';

const tasks = ['웨딩홀 방문하기', '견적과 계약 조건 비교하기', '촬영 스타일 정리하기', '드레스 피팅 예약하기', '메이크업 상담하기', '청첩장 후보 고르기', '예복 준비하기', '반지 상담 예약하기', '본식 사진 상담하기', '식순 정리하기', '하객 명단 확인하기', '신혼여행 일정 정리하기'];

export function HeaderExample() {
  const [position, setPosition] = useState<AppLayoutHeaderPosition>('sticky');
  const [tone, setTone] = useState<AppLayoutHeaderTone>('fade');
  const [scroll, setScroll] = useState<AppLayoutScroll>('document');
  const [hideScrollBar, setHideScrollBar] = useState(true);
  const [checked, setChecked] = useState<string[]>([]);
  return <AppLayout className="app-header-example" scroll={scroll} hideScrollBar={hideScrollBar} headerPosition={position} headerTone={tone}
    role={scroll === 'contained' ? 'region' : undefined} aria-label={scroll === 'contained' ? '서비스 화면' : undefined}
    tabIndex={scroll === 'contained' ? 0 : undefined}
    header={<header>
      <PageContainer className="app-header-example-header">
        <div className="app-header-example-brand-row"><span className="app-header-example-brand">bibbidi<span>.</span></span><a href="#app-header-example-last">마지막 할 일로 이동</a></div>
        <div className="app-header-example-controls">
          <label>헤더<select value={position} onChange={(event) => setPosition(event.target.value as AppLayoutHeaderPosition)}><option value="sticky">상단 유지</option><option value="static">일반 흐름</option></select></label>
          <label>배경<select value={tone} onChange={(event) => setTone(event.target.value as AppLayoutHeaderTone)}><option value="fade">아래로 사라짐</option><option value="solid">단색</option></select></label>
          <label>스크롤<select value={scroll} onChange={(event) => setScroll(event.target.value as AppLayoutScroll)}><option value="document">문서 전체</option><option value="contained">레이아웃 내부</option></select></label>
          <label><input type="checkbox" checked={hideScrollBar} onChange={(event) => setHideScrollBar(event.target.checked)} />스크롤바 숨기기</label>
        </div>
      </PageContainer>
    </header>}>
    <main id="app-header-example-main">
      <PageContainer className="app-header-example-main">
        <h1>체크리스트</h1>
        <p>스크롤하면 본문이 헤더 아래로 지나가요.</p>
        <div className="app-header-example-tasks">
          {tasks.map((task, index) => <ListRow key={task} id={index === tasks.length - 1 ? 'app-header-example-last' : undefined}
            aria-pressed={checked.includes(task)} onClick={() => setChecked((previous) => previous.includes(task) ? previous.filter((value) => value !== task) : [...previous, task])}
            left={<span className="app-header-example-check" aria-hidden="true">{checked.includes(task) ? '✓' : index + 1}</span>}
            contents={<ListRow.Texts top={task} bottom={checked.includes(task) ? '완료했어요' : '선택해서 완료 표시하기'} />} />)}
        </div>
        <TextField label="준비 메모" labelOption="sustain" placeholder="헤더 설정을 바꿔도 입력은 유지돼요" />
        <a href="#app-header-example-main">본문 맨 위로</a>
      </PageContainer>
    </main>
  </AppLayout>;
}

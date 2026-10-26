import { useEffect, useRef, useState } from 'react';
import { AppLayout } from '../../../../../components/app-layout';
import { PageContainer } from '../../../../../components/page-container';
import { WorkspaceLayout } from '../../../../../components/workspace-layout';
import { Button } from '../../../../../components/button';
import { TextField } from '../../../../../components/text-field';
import { BottomSheet } from '../../../../../components/bottom-sheet';
import { Panel } from '../../../../../components/panel';
import { PanelOverlay } from '../../../../../components/panel-overlay';
import { ListRow } from '../../../../../components/list-row';

const tasks = [
  { id: 1, title: '웨딩홀 방문하기', category: '예식장', date: '10월 12일', day: 12 },
  { id: 2, title: '견적과 계약 조건 비교하기', category: '예식장', date: '10월 15일', day: 15 },
  { id: 3, title: '두 사람의 취향에 맞는 촬영 스타일과 후보 업체 정리하기', category: '스튜디오', date: '10월 19일', day: 19 },
];
const categories = ['전체', '예식장', '스튜디오'];

export function WorkspaceExample() {
  const [screen, setScreen] = useState('checklist');
  const [category, setCategory] = useState('전체');
  const [showNavigation, setShowNavigation] = useState(true);
  const [narrow, setNarrow] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  // Content state belongs to the screen, so moving between panel and modal keeps it.
  const [memos, setMemos] = useState<Record<number, string>>({});
  const trigger = useRef<HTMLButtonElement | null>(null);
  const hadSelection = useRef(false);
  const task = tasks.find((item) => item.id === selected);
  const visible = tasks.filter((item) => category === '전체' || item.category === category);
  const close = () => setSelected(null);

  useEffect(() => {
    if (hadSelection.current && !task) trigger.current?.focus({ preventScroll: true });
    hadSelection.current = !!task;
  }, [task]);

  const details = task && <div className="workspace-example-detail">
    <p>{task.category} · {task.date}</p>
    <TextField label="메모" labelOption="sustain" placeholder="확인할 내용을 적어보세요" value={memos[task.id] ?? ''}
      onChange={(event) => setMemos((previous) => ({ ...previous, [task.id]: event.target.value }))} />
    <p>창 너비를 바꿔도 선택한 항목과 메모가 유지돼요.</p>
  </div>;

  return <AppLayout className="workspace-example">
    <div className="workspace-example-options" aria-label="예제 설정">
      <div><label htmlFor="workspace-example-screen">화면</label><select id="workspace-example-screen" value={screen} onChange={(event) => setScreen(event.target.value)}><option value="checklist">체크리스트</option><option value="calendar">캘린더</option></select></div>
      <label><input type="checkbox" checked={showNavigation} onChange={(event) => setShowNavigation(event.target.checked)} />카테고리 영역</label>
      <label><input type="checkbox" checked={narrow} onChange={(event) => setNarrow(event.target.checked)} />좁은 부모 영역</label>
    </div>
    <main className="workspace-example-page">
      <PageContainer width="wide">
        <header className="workspace-example-header">
          <div><span className="workspace-example-brand">bibbidi</span><h1>{screen === 'checklist' ? '체크리스트' : '캘린더'}</h1></div>
          <Button size="small" color="dark" variant="weak" onClick={(event) => { trigger.current = event.currentTarget; setSelected(task ? null : 1); }}>{task ? '상세 닫기' : '상세 열기'}</Button>
        </header>
        <div style={narrow ? { maxWidth: 'var(--layout-width-main-min)' } : undefined}>
          <WorkspaceLayout
            navigation={showNavigation ? <nav className="workspace-example-categories" aria-label="준비 카테고리">
              {categories.map((name) => <button type="button" key={name} aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>)}
            </nav> : undefined}
            asideOpen={!!task}
            aside={({ asidePlacement, isMobile }) => {
              if (!task) return null;
              const panel = <Panel header={<Panel.Header title={task.title} />}
                footer={<Button size="small" color="dark" variant="weak" onClick={close}>닫기</Button>}>{details}</Panel>;
              if (asidePlacement === 'docked') return <aside className="workspace-example-panel" aria-label="선택 항목 상세">{panel}</aside>;
              if (isMobile) return <BottomSheet open onClose={close} header={<BottomSheet.Header>{task.title}</BottomSheet.Header>}>{details}</BottomSheet>;
              return <PanelOverlay open onClose={close} aria-label={task.title} returnFocusRef={trigger}>{panel}</PanelOverlay>;
            }}>
            <section className="workspace-example-content" aria-label={screen === 'checklist' ? '할 일 목록' : '월간 달력'}>
              {screen === 'checklist' ? <>
                <div className="workspace-example-section-heading"><h2>{category === '전체' ? '내 할 일' : category}</h2><span>{visible.length}개</span></div>
                {visible.map((item) => <ListRow key={item.id} withArrow aria-current={selected === item.id ? 'true' : undefined}
                  contents={<ListRow.Texts top={item.title} bottom={`${item.category} · ${item.date}`} />}
                  onClick={(event) => { trigger.current = event.currentTarget; setSelected(item.id); }} />)}
              </> : <>
                <div className="workspace-example-section-heading"><h2>10월</h2><span>일정이 있는 날짜를 선택하세요</span></div>
                <div className="workspace-example-calendar" role="group" aria-label="10월 일정">
                  {['월', '화', '수', '목', '금', '토', '일'].map((day) => <span key={day}>{day}</span>)}
                  {Array.from({ length: 34 }, (_, index) => {
                    if (index < 3) return <span key={`empty-${index}`} aria-hidden="true" />;
                    const day = index - 2;
                    const item = visible.find((entry) => entry.day === day);
                    return <button type="button" key={day} disabled={!item} aria-label={`10월 ${day}일${item ? ` ${item.title}` : ' 일정 없음'}`}
                      aria-pressed={!!item && selected === item.id}
                      onClick={(event) => { if (item) { trigger.current = event.currentTarget; setSelected(item.id); } }}>
                      {day}{item && <span aria-hidden="true" />}
                    </button>;
                  })}
                </div>
              </>}
            </section>
          </WorkspaceLayout>
        </div>
      </PageContainer>
    </main>
  </AppLayout>;
}

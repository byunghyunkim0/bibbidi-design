import { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { Accordion } from '../../../../components/accordion';
import { Button } from '../../../../components/button';
import { Preview } from '../../../components/Preview';

export function Composition() {
  const [confirmed, setConfirmed] = useState(false);
  return <div className="accordion-doc accordion-doc-stack">
    <p className="accordion-doc-intro">항목은 제목과 펼침 아이콘이 있는 트리거, 상세 내용을 담는 패널로 구성돼요. 제목은 필수이고, 앞쪽 장식 요소와 보충 설명은 필요할 때 추가해요. 제목이 길면 줄바꿈하며, 설명도 접힌 상태에서 읽을 수 있어요.</p>
    <Preview title="Anatomy" caption="트리거는 펼침을 제어하고, 패널은 상세 내용을 담아요">
      <div className="accordion-doc-example">
        <Accordion defaultValue={['schedule']} variant="separated" headingLevel={3} aria-label="예식 준비 항목 구성">
          <Accordion.Item value="schedule" title="예식 일정 정하기" description="희망 날짜와 시간대를 함께 확인해요" prefix={<CalendarDays />}>
            <p>후보 날짜를 정리하고 양가 일정과 공간 예약 가능 여부를 확인하세요. 아래 버튼처럼 추가 동작은 패널 안에 배치해요.</p>
            <Button size="small" variant="weak" color="dark" onClick={() => setConfirmed(!confirmed)}>{confirmed ? '확인 취소' : '준비 항목 확인'}</Button>
            <p role="status">{confirmed ? '준비 항목을 확인했어요.' : '버튼으로 확인 상태를 바꿔보세요.'}</p>
          </Accordion.Item>
          <Accordion.Item value="budget" title="예산 나누기"><p>항목별 예상 비용과 우선순위를 정리해요.</p></Accordion.Item>
        </Accordion>
      </div>
    </Preview>
    <div className="accordion-doc-parts">
      <div><strong>Prefix · 선택</strong><p>분류를 보조하는 아이콘이나 짧은 장식을 넣어요. 장식 요소는 읽기 순서에서 제외되므로 의미는 제목에도 담아요.</p></div>
      <div><strong>Title & Description</strong><p>제목만으로 내용을 예상할 수 있게 써요. 설명은 제목의 맥락을 보충하고 상세 정보는 패널에 넣어요.</p></div>
      <div><strong>Chevron · 자동 표시</strong><p>접히면 아래쪽, 펼치면 위쪽을 가리켜요. 아이콘을 포함한 트리거 전체를 누를 수 있어요.</p></div>
      <div><strong>Content · 자유 구성</strong><p>본문, 목록, 링크, 버튼 등을 조합할 수 있어요. 접어도 내부 상태는 유지되고, 숨긴 패널은 Tab 탐색에서 제외돼요.</p></div>
    </div>
  </div>;
}

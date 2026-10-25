import { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { ListRow } from '../../../../components/list-row';

export function States() {
  const [count, setCount] = useState(0);
  const [category, setCategory] = useState('예식장');
  const [loading, setLoading] = useState(true);
  return <div className="list-row-doc list-row-doc-stack">
    <p className="list-row-doc-intro">onClick을 전달하면 행 전체가 네이티브 버튼이 돼요. 호버에는 중립 배경, 누르는 동안에는 연한 Gold 배경을 표시해요. 화살표는 상세 화면으로 이동하는 행에 사용하고, 자체 동작은 갖지 않아요.</p>
    <div className="list-row-doc-surface">
      <ListRow border="none" contents={<ListRow.Texts top="일정 확인" bottom="행 전체를 누를 수 있어요" />} withArrow onClick={() => setCount((value) => value + 1)} />
      <ListRow contents={<ListRow.Texts top="배경 피드백 끄기" bottom="키보드 포커스는 유지해요" />} withTouchEffect={false} onClick={() => setCount((value) => value + 1)} />
      <ListRow disabled contents={<ListRow.Texts top="예약 마감" bottom="type1 · 콘텐츠를 연하게 표시해요" />} withArrow onClick={() => setCount((value) => value + 1)} />
      <ListRow disabled disabledStyle="type2" contents={<ListRow.Texts top="선택할 수 없는 일정" bottom="type2 · 중립 배경을 더해요" />} withArrow onClick={() => setCount((value) => value + 1)} />
      <ListRow aria-disabled="true" contents={<ListRow.Texts top="예약 준비 중" bottom="탭 순서에 남아 있지만 실행되지 않아요" />} onClick={() => setCount((value) => value + 1)} />
    </div>
    <p className="list-row-doc-feedback" role="status">실행 횟수: {count}</p>
    <div>
      <h3 className="list-row-doc-label">선택 상태</h3>
      <div className="list-row-doc-surface">
        {['예식장', '스튜디오'].map((name) => <ListRow key={name} border="none"
          selected={category === name} aria-pressed={category === name}
          contents={<ListRow.Texts top={name} />} onClick={() => setCategory(name)} />)}
        <ListRow selected disabled contents={<ListRow.Texts top="선택된 비활성 행" />} onClick={() => {}} />
      </div>
      <p className="list-row-doc-note">selected는 약한 Gold 배경과 왼쪽 강조선으로 현재 행을 표시해요. 호버와 터치 효과를 꺼도 선택 표시는 유지하며, disabled와 함께 사용할 수 있어요.</p>
    </div>
    <div>
      <h3 className="list-row-doc-label">로딩 · 실제 행과 같은 여백</h3>
      <div className="list-row-doc-surface">{loading ? <ListRow.Loader type="circle" aria-label="방문 일정을 불러오는 중" /> : <ListRow border="none" left={<ListRow.Asset shape="circle" aria-hidden="true"><CalendarDays size={22} /></ListRow.Asset>} contents={<ListRow.Texts top="웨딩홀 방문 일정" bottom="10월 31일 토요일 · 오후 2시" />} />}</div>
      <div className="list-row-doc-controls"><label><input type="checkbox" checked={loading} onChange={(event) => setLoading(event.target.checked)} />로딩 상태</label></div>
      <div className="list-row-doc-surface"><ListRow.Loader type="square" aria-label="사각형 에셋 로딩 예시" /><ListRow.Loader type="bar" aria-label="텍스트 로딩 예시" /></div>
      <p className="list-row-doc-note">Loader는 square·circle·bar를 제공해요. 로딩이 끝나면 실제 행으로 교체하세요. 스크린 리더에는 상태 이름을 전달하며, 모션 줄이기 설정에서는 점멸을 멈춰요.</p>
    </div>
  </div>;
}

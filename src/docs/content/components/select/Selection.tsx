import { Select } from '../../../../components/select';
import { preparations, regions } from './examples';

export function Selection() {
  return <div className="select-doc select-doc-stack">
    <p className="select-doc-intro">입력 영역은 선택한 값과 펼침 아이콘으로 구성돼요. 목록은 입력 영역의 너비에 맞춰 열리고, 공간이 부족하면 위쪽으로 펼쳐져요. 긴 목록은 내부에서 스크롤해요.</p>
    <div className="select-doc-grid">
      <div><h3 className="select-doc-label">Single · 하나 고르기</h3><Select label="예식 지역" options={regions} defaultValue="seoul" description="선택하면 목록이 닫혀요." /></div>
      <div><h3 className="select-doc-label">Multiple · 여러 개 고르기</h3><Select multiple label="함께 준비할 항목" options={preparations} defaultValue={['venue', 'studio']} description="다시 누르면 해제돼요. 선택 후 바깥을 눌러 닫아요." /></div>
    </div>
    <p className="select-doc-note">다중 선택은 첫 번째 항목과 나머지 개수로 요약해요. 대표 항목은 옵션 순서를 따르고, 목록을 열면 선택한 모든 항목을 확인할 수 있어요.</p>
    <pre className="select-doc-code"><code>{`<Select multiple label="함께 준비할 항목"
  options={preparations}
  defaultValue={['venue', 'studio']}
  name="preparation"
/>
// 제출 시 new FormData(form).getAll('preparation')`}</code></pre>
    <div><h3 className="select-doc-label">Group · 관련 있는 항목 묶기</h3><p className="select-doc-intro">같은 group의 옵션을 모으고 그룹 사이에 구분선을 표시해요. 설명은 목록에서만 보여주고, 선택한 값에는 짧은 라벨만 남겨요. 아이콘 없이도 뜻이 전달되도록 작성하세요.</p>
      <pre className="select-doc-code"><code>{`const regions = [
  { value: 'seoul', label: '서울', group: '수도권',
    description: '도심 속 다양한 예식 공간' },
  { value: 'gyeonggi', label: '경기', group: '수도권' },
  { value: 'busan', label: '부산', group: '그 외 지역' },
];`}</code></pre>
    </div>
  </div>;
}

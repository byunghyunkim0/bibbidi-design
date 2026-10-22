import { Select } from '../../../../components/select';
import { regions } from './examples';
export function States() {
  return <div className="select-doc select-doc-stack">
    <p className="select-doc-intro">열린 입력 영역은 Ink 테두리로, 선택한 항목은 연한 Gold 배경과 체크로 구분해요. 키보드로 탐색 중인 항목에는 별도 테두리를 표시해 선택값과 구분해요.</p>
    <div className="select-doc-grid">
      <Select label="기본" placeholder="지역 선택" options={regions} />
      <Select label="선택됨" defaultValue="seoul" options={regions} />
      <Select label="오류" options={regions} error="예식 지역을 선택해주세요." required />
      <Select label="비활성화" defaultValue="seoul" options={regions} disabled description="입력과 폼 제출에서 제외돼요." />
      <Select label="읽기 전용" defaultValue="seoul" options={regions} readOnly description="값을 확인하고 제출할 수 있지만 변경할 수 없어요." />
      <Select label="개별 옵션 비활성화" options={regions} description="제주는 목록에 표시되지만 선택할 수 없어요." />
    </div>
    <div><h3 className="select-doc-label">Size · 입력 영역의 크기</h3><div className="select-doc-grid">
      <Select label="Large · 기본" defaultValue="seoul" options={regions} size="large" description="52px 높이. 모바일과 일반 폼에 사용해요." />
      <Select label="Medium · 조밀한 폼" defaultValue="seoul" options={regions} size="medium" description="44px 높이. 목록 항목도 작아져 데스크톱에 권장해요." />
    </div></div>
  </div>;
}

const props = [
  ['options', 'SelectOption[]', '필수', '옵션 목록. value는 비어 있지 않은 고유 문자열이에요.'],
  ['label', 'string', '필수', '필드의 접근성 이름. labelHidden이 false이면 화면에도 표시해요.'],
  ['labelHidden / listLabel', 'boolean / string', 'false / label', '시각적 라벨 숨김 / 목록의 별도 접근성 이름. 라벨을 숨겨도 접근성 연결은 유지해요.'],
  ['variant', "'box' | 'inline'", "'box'", '폼 입력 / 정보 행 안의 간결한 선택 필드'],
  ['open / onOpenChange', 'boolean / (open: boolean) => void', '내부 상태 / —', '열림 상태의 외부 제어와 변경 요청. value 제어와는 독립적이에요.'],
  ['closeOnSelect', 'boolean', 'true', '단일 선택의 새 값을 고르면 닫을지 결정해요. 현재 값 재선택은 변경 없이 닫고, 다중 선택은 계속 열려요.'],
  ['loading', 'boolean', 'false', '변경을 막고 진행 상태를 전달해요. 열린 목록과 버튼 초점은 유지하며, 값 확정과 실패 처리는 사용처가 맡아요.'],
  ['multiple', 'boolean', 'false', '다중 선택. 실행 중 바꿀 때는 key로 새로 마운트하세요.'],
  ['value / defaultValue', 'string | string[]', "'' / []", '단일은 문자열, 다중은 배열. 외부 제어 값 또는 초기 내부 값이에요.'],
  ['onChange', '(value: string) => void | (value: string[]) => void', '—', '선택 변경 시 호출. multiple에 맞는 타입을 사용하세요.'],
  ['placeholder', 'string', '선택해주세요', '아무것도 선택하지 않았을 때 표시해요.'],
  ['size', "'medium' | 'large'", "'large'", '입력 영역과 목록 항목의 크기'],
  ['prefix', 'ReactNode', '—', '입력 영역 앞의 장식용 아이콘'],
  ['description / error', 'string', '—', '도움말 또는 오류 메시지. error가 우선하며 오류 상태도 적용해요.'],
  ['invalid', 'boolean', 'false', '오류 외형과 aria-invalid 적용. 제출 검증은 별도로 구현하세요.'],
  ['disabled / readOnly', 'boolean', 'false', 'disabled는 초점·제출 제외, readOnly는 변경만 제한해요.'],
  ['required', 'boolean', 'false', '필수 표시와 네이티브 폼 검증. 읽기 전용은 검증하지 않아요.'],
  ['name / form', 'string', '—', '폼 필드 이름 / 연결할 form ID. name이 있어야 제출돼요.'],
  ['id', 'string', '자동 생성', '입력 버튼 ID. 같은 화면에서 유일하게 지정하세요.'],
  ['className / style', 'string / CSSProperties', '—', '바깥 필드의 스타일. 목록은 사용처 DOM 안에서 Popover top layer로 표시돼요.'],
  ['ref', 'Ref<SelectHandle>', '—', 'focus(options?: FocusOptions)를 제공해요. 실제 초점 대상은 환경에 따라 버튼 또는 네이티브 select예요.'],
  ['onBlur', '() => void', '—', '선택 필드에서 초점을 잃을 때 호출해요.'],
];
const optionProps = [
  ['value', 'string', '필수', '비어 있지 않은 고유 값. 폼에 전달되는 값이에요.'],
  ['label', 'string', '필수', '목록·선택값에 표시하며 키보드 문자 탐색에 사용해요.'],
  ['description', 'string', '—', '목록에서만 보이는 보충 설명'],
  ['prefix', 'ReactNode', '—', '장식용 아이콘. 상호작용 요소는 넣지 마세요.'],
  ['group', 'string', '—', '그룹 이름. 그룹과 내부 항목은 처음 등장한 순서를 따라요.'],
  ['disabled', 'boolean', 'false', '선택과 키보드 탐색에서 제외해요.'],
];
function PropsTable({ title, rows }: { title: string; rows: string[][] }) {
  return <div><h3 className="select-doc-label">{title}</h3><div className="select-doc-table-wrap" tabIndex={0} role="region" aria-label={`${title} 속성 표`}>
    <table className="select-doc-table"><thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead><tbody>{rows.map(([name, type, fallback, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{fallback}</code></td><td>{description}</td></tr>)}</tbody></table>
  </div></div>;
}
export function Api() {
  return <div className="select-doc select-doc-stack">
    <p className="select-doc-intro">Select는 라벨과 combobox 버튼, listbox 목록으로 구성돼요. 초점은 버튼에 유지하며 aria-activedescendant로 탐색 중인 항목을 연결해요. 내부 네이티브 select가 폼 제출과 필수 검증을 담당해요. Popover API가 없는 환경에서는 네이티브 select를 직접 표시하며 목록 외형과 열림 동작은 브라우저가 담당해요.</p>
    <pre className="select-doc-code"><code>{`import { useState } from 'react';
import { Select } from './components/select';
import type { SelectProps, SelectOption, SelectSize, SelectHandle } from './components/select';

const options: SelectOption[] = [
  { value: 'seoul', label: '서울' },
  { value: 'busan', label: '부산' },
];

function RegionForm() {
  const [region, setRegion] = useState('');
  return (
    <form onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      console.log(data.get('region'));
    }} onReset={() => setRegion('')}>
      <Select label="예식 지역" options={options}
        value={region} onChange={setRegion}
        name="region" required />
      <button type="reset">초기화</button>
      <button type="submit">저장</button>
    </form>
  );
}`}</code></pre>
    <PropsTable title="SelectProps" rows={props} /><PropsTable title="SelectOption" rows={optionProps} />
    <p className="select-doc-note">value와 defaultValue를 함께 사용하지 마세요. 내부 상태는 폼 초기화 시 defaultValue로 돌아가고, 외부 제어 상태는 폼의 onReset에서 직접 갱신해요. 옵션을 제거하거나 비활성화하면 선택값도 유효한 값으로 갱신하세요. 다중 선택은 FormData.getAll(name)으로 읽어요. 검색 입력, 전체 선택, 선택 개수 제한은 제공하지 않아요. 기존 DOM ref를 사용했다면 SelectHandle로 바꾸고 focus()만 호출하세요. 네이티브 대체 환경에서는 loading 시 초점이 제외되며, closeOnSelect와 open으로 브라우저 자체 팝업의 열림을 제어할 수 없어요.</p>
  </div>;
}

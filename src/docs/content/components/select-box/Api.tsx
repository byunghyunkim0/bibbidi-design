const groupProps = [
  ['type', "'single' | 'multiple'", "'single'", '단일 또는 다중 선택. 사용 도중 변경할 때는 key로 새 그룹을 마운트하세요.'],
  ['value / defaultValue', 'string | string[]', '—', 'single은 문자열, multiple은 문자열 배열. value는 외부 상태, defaultValue는 초기 내부 상태예요.'],
  ['onChange', '(value: string) => void | (value: string[]) => void', '—', '선택이 반영될 때 새 값을 전달해요. type에 맞는 콜백을 사용하세요.'],
  ['columns', '1 | 2 | 3', '1', '1열은 horizontal, 2~3열은 vertical 배치가 기본이에요.'],
  ['hideControl', 'boolean', 'false', '선택 표시를 숨기고 테두리로 선택 상태를 구분해요.'],
  ['disabled', 'boolean', 'false', '그룹 전체를 비활성화해요. aria-disabled=true도 동일하게 처리해요.'],
  ['name / form', 'string', '자동 생성 / —', '폼 필드 이름과 연결할 form ID. 다중 선택 값은 FormData.getAll(name)으로 읽어요.'],
  ['maxSelected', 'number', '—', 'multiple 전용. 선택 가능한 최대 개수예요.'],
  ['onLimitReached', '(max: number) => void', '—', 'multiple 전용. 한도를 넘는 선택을 차단할 때 호출해요.'],
  ['children', 'ReactNode', '—', 'SelectBox.Item. Fragment나 래퍼 안에서도 사용할 수 있어요.'],
  ['ref', 'Ref<HTMLDivElement>', '—', '그룹 요소 참조'],
];
const itemProps = [
  ['value', 'string', '필수', '그룹 안에서 유일한 선택값'],
  ['label', 'ReactNode', '필수', '항목 제목과 접근성 이름'],
  ['description', 'ReactNode', '—', '제목 아래에 표시하는 보충 설명'],
  ['prefix', 'ReactNode', '—', '장식용 아이콘이나 이미지. 접근성 트리에서는 숨겨요.'],
  ['layout', "'horizontal' | 'vertical'", '그룹 열 수에 따름', '개별 항목의 콘텐츠 배치'],
  ['hideControl', 'boolean', '그룹 값', '개별 선택 표시를 숨겨요.'],
  ['footer', 'ReactNode', '—', '추가 콘텐츠. 링크·버튼·입력 요소를 포함하지 마세요.'],
  ['footerVisibility', "'when-selected' | 'when-not-selected' | 'always'", "'when-selected'", '추가 콘텐츠의 표시 조건'],
  ['disabled', 'boolean', 'false', '개별 항목 비활성화. aria-disabled=true도 동일하게 처리해요.'],
  ['required', 'boolean', 'false', '네이티브 필수 입력. single은 그룹 중 하나, multiple은 지정한 항목 자체가 필수예요.'],
  ['ref', 'Ref<HTMLInputElement>', '—', '실제 radio 또는 checkbox 입력 참조'],
];
function PropsTable({ title, rows }: { title: string; rows: string[][] }) {
  return <div><h3 className="select-box-doc-label">{title}</h3>
    <div className="select-box-doc-table-wrap" tabIndex={0} role="region" aria-label={`${title} 속성 표`}>
      <table className="select-box-doc-table"><thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
        <tbody>{rows.map(([name, type, fallback, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{fallback}</code></td><td>{description}</td></tr>)}</tbody>
      </table>
    </div>
  </div>;
}

export function Api() {
  return <div className="select-box-doc">
    <p className="select-box-doc-intro">SelectBox는 div 그룹, SelectBox.Item은 네이티브 input을 포함한 label이에요. 그룹은 div 속성을, 항목은 input 속성을 전달할 수 있어요. 항목의 className과 style은 바깥 label에 적용돼요. 입력 종류와 선택 상태는 그룹에서 관리해요.</p>
    <pre className="select-box-doc-code"><code>{`import { useState } from 'react';
import { SelectBox } from './components/select-box';
import type {
  SelectBoxProps, SelectBoxItemProps, SelectBoxColumns,
  SelectBoxLayout, SelectBoxFooterVisibility,
} from './components/select-box';

function VenueForm() {
  const [value, setValue] = useState('indoor');
  return (
    <form onSubmit={handleSubmit} onReset={() => setValue('indoor')}>
      <SelectBox value={value} onChange={setValue}
        name="venue" aria-label="예식 공간">
        <SelectBox.Item value="indoor" label="실내 예식" required />
        <SelectBox.Item value="outdoor" label="야외 예식" />
      </SelectBox>
      <button type="reset">초기화</button>
      <button type="submit">선택 확인</button>
    </form>
  );
}

function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  console.log(data.get('venue'));
}`}</code></pre>
    <div className="select-box-doc-stack"><PropsTable title="SelectBoxProps" rows={groupProps} /><PropsTable title="SelectBoxItemProps" rows={itemProps} /></div>
    <p className="select-box-doc-note">value와 defaultValue는 함께 사용하지 마세요. 각 그룹의 name은 폼 안에서 구분해요. 선택된 항목을 제거하거나 비활성화할 때는 유효한 선택값으로 갱신하세요. 항목의 onChange는 네이티브 입력 이벤트이므로 선택값을 연동할 때는 그룹의 onChange를 사용하세요.</p>
  </div>;
}

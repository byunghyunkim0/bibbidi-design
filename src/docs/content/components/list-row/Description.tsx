import { useState } from 'react';
import { ListRow } from '../../../../components/list-row';
import { Select } from '../../../../components/select';
import { Preview } from '../../../components/Preview';

export function Description() {
  const [status, setStatus] = useState('prev');
  return <div className="list-row-doc list-row-doc-stack">
    <p className="list-row-doc-intro">이름과 값으로 구성된 상세 정보는 dl 안에 ListRow.Description을 배치해요. term은 dt, description은 dd로 렌더링해 의미를 유지하고 일반 행의 여백과 구분선을 공유해요. 값에는 텍스트 또는 독립적인 컨트롤을 넣을 수 있어요.</p>
    <Preview title="Description · 이름과 값" caption="컨트롤의 상태와 변경 정책은 사용처에서 관리해요.">
      <dl className="list-row-doc-description">
        <ListRow.Description border="none" term="카테고리" description="예식장" />
        <ListRow.Description term="상태" description={<Select label="상태 변경" listLabel="상태 선택"
          labelHidden variant="inline" size="medium" value={status} onChange={setStatus}
          options={[{ value: 'prev', label: '예정' }, { value: 'done', label: '완료' }]} />} />
      </dl>
    </Preview>
    <pre className="list-row-doc-code"><code>{`<dl>
  <ListRow.Description border="none" term="카테고리" description="예식장" />
  <ListRow.Description term="상태" description={statusEditor} />
</dl>`}</code></pre>
    <p className="list-row-doc-note">Description을 dl의 직접 자식으로 사용하세요. 행 전체의 클릭·선택·비활성 API는 제공하지 않아요. 내부 컨트롤의 접근성 이름·로딩·비활성 상태는 해당 컨트롤에 지정해요.</p>
  </div>;
}

import { useId } from 'react';
import { ListHeader } from '../../../../components/list-header';
import { ListRow } from '../../../../components/list-row';
import { Panel } from '../../../../components/panel';
import { Preview } from '../../../components/Preview';

export function Spacing() {
  const edgeTitleId = useId();
  const insetTitleId = useId();
  return <div className="list-header-doc">
    <p>좌우 여백을 제공하는 곳을 하나로 정해요. 헤더와 행이 각자 같은 여백을 갖거나, 부모가 여백을 제공하고 둘 다 none을 사용해요. 헤더의 상하 여백은 유지돼요.</p>
    <Preview title="부모 여백 없음" caption="ListHeader와 ListRow가 같은 좌우 여백을 제공해요.">
      <section className="list-header-doc-surface" aria-labelledby={edgeTitleId}>
        <ListHeader title="할 일 정보" titleId={edgeTitleId} headingLevel={3} />
        <dl className="list-header-doc-list">
          <ListRow.Description border="none" term="카테고리" description="웨딩홀" />
          <ListRow.Description term="상태" description="예정" />
        </dl>
      </section>
    </Preview>
    <Preview title="Panel이 본문 여백 제공" caption="패널 본문 안에서는 헤더와 행의 horizontalPadding을 none으로 지정해요.">
      <div className="list-header-doc-panel">
        <Panel header={<Panel.Header title="웨딩홀 투어" headingLevel={3} />}>
          <section aria-labelledby={insetTitleId}>
            <ListHeader title="할 일 정보" titleId={insetTitleId} headingLevel={4} horizontalPadding="none" />
            <dl className="list-header-doc-list">
              <ListRow.Description border="none" term="카테고리" description="웨딩홀" horizontalPadding="none" />
              <ListRow.Description term="상태" description="예정" horizontalPadding="none" />
            </dl>
          </section>
        </Panel>
      </div>
    </Preview>
    <pre className="list-header-doc-code"><code>{`// Panel 본문은 기본 여백을 제공해요.
<Panel header={<Panel.Header title="웨딩홀 투어" />}>
  <section aria-labelledby="task-information">
    <ListHeader title="할 일 정보" titleId="task-information"
      headingLevel={3} horizontalPadding="none" />
    <dl>
      <ListRow.Description term="카테고리" description="웨딩홀"
        border="none" horizontalPadding="none" />
      <ListRow.Description term="상태" description="예정"
        horizontalPadding="none" />
    </dl>
  </section>
</Panel>`}</code></pre>
  </div>;
}

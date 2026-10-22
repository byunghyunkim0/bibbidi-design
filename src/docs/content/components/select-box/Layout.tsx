import { CalendarDays, Camera, Flower2 } from 'lucide-react';
import { SelectBox } from '../../../../components/select-box';

export function Layout() {
  return <div className="select-box-doc select-box-doc-stack">
    <p className="select-box-doc-intro">1열은 아이콘·본문·선택 표시가 가로로 놓여요. 2~3열에서는 아이콘과 선택 표시를 위에 두고 본문을 아래로 배치해요. 같은 행의 박스는 가장 긴 콘텐츠에 맞춰 높이가 같아져요. 작은 화면에서는 화면과 문구 길이에 맞게 열 수를 줄이세요.</p>
    {([1, 2, 3] as const).map((columns) => <div key={columns}>
      <h3 className="select-box-doc-label">{columns}열 · {columns === 1 ? 'horizontal' : 'vertical'}</h3>
      <SelectBox columns={columns} defaultValue="venue" aria-label={`${columns}열 배치 예제`}>
        <SelectBox.Item value="venue" label="웨딩홀" description={columns === 3 ? undefined : '함께할 공간을 찾아요'} prefix={<CalendarDays />} />
        <SelectBox.Item value="studio" label="스튜디오" description={columns === 3 ? undefined : '자연스러운 분위기의 사진을 남겨요'} prefix={<Camera />} />
        <SelectBox.Item value="flower" label="플라워" description={columns === 3 ? undefined : '나만의 부케를 골라요'} prefix={<Flower2 />} />
      </SelectBox>
    </div>)}
    <pre className="select-box-doc-code"><code>{`<SelectBox columns={2} aria-label="준비 항목">
  <SelectBox.Item value="venue" label="웨딩홀" prefix={<CalendarDays />} />
  <SelectBox.Item value="studio" label="스튜디오" prefix={<Camera />} />
</SelectBox>`}</code></pre>
  </div>;
}

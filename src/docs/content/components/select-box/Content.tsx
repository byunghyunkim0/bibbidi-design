import { CalendarDays, Camera } from 'lucide-react';
import { Badge } from '../../../../components/badge';
import { SelectBox } from '../../../../components/select-box';

export function Content() {
  return <div className="select-box-doc select-box-doc-stack">
    <div><h3 className="select-box-doc-label">아이콘 · 제목 · 설명</h3>
      <p className="select-box-doc-intro">prefix로 아이콘이나 장식 요소를 넣고, label에 배지를 조합할 수 있어요. description은 비교에 필요한 내용을 짧게 적어요.</p>
      <SelectBox defaultValue="snap" aria-label="촬영 상품">
        <SelectBox.Item value="snap" label={<>본식 스냅 <Badge size="small">추천</Badge></>} description="예식의 소중한 순간을 사진으로 남겨요" prefix={<Camera />} />
        <SelectBox.Item value="day" label="데이트 스냅" description="자연스러운 일상을 기록해요" prefix={<CalendarDays />} />
      </SelectBox>
    </div>
    <div><h3 className="select-box-doc-label">추가 콘텐츠 · footer</h3>
      <p className="select-box-doc-intro">기본값은 선택한 항목에서만 추가 정보를 보여줘요. footerVisibility를 always 또는 when-not-selected로 바꿀 수 있어요. 추가 콘텐츠도 박스의 선택 영역에 포함돼요.</p>
      <SelectBox defaultValue="basic" aria-label="촬영 패키지">
        <SelectBox.Item value="basic" label="기본 패키지" description="사진 촬영" footer={<span className="select-box-doc-detail">촬영 2시간 · 보정 사진 30장 제공</span>} />
        <SelectBox.Item value="full" label="올인원 패키지" description="사진과 영상 촬영" footer={<span className="select-box-doc-detail">촬영 4시간 · 보정 사진 60장 · 하이라이트 영상 제공</span>} />
      </SelectBox>
      <pre className="select-box-doc-code"><code>{`<SelectBox.Item
  value="basic" label="기본 패키지" description="사진 촬영"
  footer={<span>촬영 2시간 · 보정 사진 30장 제공</span>}
  footerVisibility="when-selected"
/>`}</code></pre>
    </div>
  </div>;
}

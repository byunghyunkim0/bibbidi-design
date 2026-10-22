export function Usage() {
  return <div className="bottom-sheet-doc">
    <p>open으로 표시 상태를 관리하고 onClose에서 false로 바꿔요. 제목은 Header, 보충 설명은 HeaderDescription, 하단 실행 버튼은 CTA로 구성해요.</p>
    <pre className="bottom-sheet-doc-code"><code>{`const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>일정 확인</Button>
<BottomSheet
  open={open}
  onClose={() => setOpen(false)}
  header={<BottomSheet.Header>상담 일정을 확인하세요</BottomSheet.Header>}
  headerDescription={
    <BottomSheet.HeaderDescription>예약 정보를 확인해주세요.</BottomSheet.HeaderDescription>
  }
  cta={<BottomSheet.CTA onClick={() => setOpen(false)}>확인</BottomSheet.CTA>}
>
  <p>예약한 시간에 담당자가 상담을 도와드려요.</p>
</BottomSheet>`}</code></pre>
    <p>두 가지 동작은 DoubleCTA의 leftButton과 rightButton으로 배치해요. 선택 목록은 Select의 value와 onChange로 관리해요. 선택 직후 닫거나, CTA에서 최종 확인할 수 있어요.</p>
    <pre className="bottom-sheet-doc-code"><code>{`<BottomSheet.Select
  aria-label="상담 방식"
  value={value}
  onChange={setValue}
  options={[
    { name: '방문 상담', value: 'visit' },
    { name: '전화 상담', value: 'phone' },
  ]}
/>`}</code></pre>
  </div>;
}

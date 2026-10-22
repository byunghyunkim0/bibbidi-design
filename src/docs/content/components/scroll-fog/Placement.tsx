import { ScrollExample } from './examples/ScrollExample';

export function Placement() {
  return (
    <div className="scroll-fog-doc">
      <p className="scroll-fog-doc-intro">placement에 가려지는 가장자리를 지정해요. 한 방향부터 네 방향까지 조합할 수 있고, 실제 콘텐츠가 넘치면 해당 축으로 스크롤돼요.</p>
      <div className="scroll-fog-doc-stack">
        <div><h3 className="scroll-fog-doc-label">left + right · 가로 스크롤</h3><ScrollExample placement={['left', 'right']} label="가로 준비 목록" /></div>
        <div><h3 className="scroll-fog-doc-label">top + bottom + left + right · 두 축 스크롤</h3><ScrollExample placement={['top', 'bottom', 'left', 'right']} size={40} label="두 축 준비 목록" /></div>
      </div>
      <p className="scroll-fog-doc-note">페이드는 스크롤 시작과 끝에서도 유지돼요. 스크롤 위치에 따른 표시 전환이나 별도 스크롤 이벤트 처리가 필요하지 않아요.</p>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Select } from '../../../../components/select';
import { Preview } from '../../../components/Preview';

const options = [
  { value: 'prev', label: '예정' },
  { value: 'continue', label: '진행 중' },
  { value: 'done', label: '완료' },
];

export function ControlledSelection() {
  const [value, setValue] = useState('prev');
  const [open, setOpen] = useState(false);
  const [request, setRequest] = useState<string | null>(null);
  const [fail, setFail] = useState(false);
  const [error, setError] = useState<string>();

  useEffect(() => {
    if (request === null) return;
    const timeout = window.setTimeout(() => {
      if (fail) setError('저장하지 못했어요. 다시 선택해주세요.');
      else { setValue(request); setOpen(false); }
      setRequest(null);
    }, 600);
    return () => window.clearTimeout(timeout);
  }, [request, fail]);

  return <div className="select-doc select-doc-stack">
    <p className="select-doc-intro">정보 행에서는 inline을 사용하고, 이미 보이는 항목 이름이 있으면 시각적 라벨을 숨겨요. 저장 요청과 성공·실패 시점은 사용처에서 정하고 Select는 선택·열림·진행 상태를 표시해요.</p>
    <Preview title="Inline · 저장 결과에 따라 값 확정" caption="이 예제는 네트워크 요청 없이 저장 결과를 600ms 후 재현해요.">
      <div className="select-doc-playground">
        <label className="select-doc-check"><input type="checkbox" checked={fail} disabled={request !== null} onChange={(event) => setFail(event.target.checked)} />저장 실패 재현</label>
        <div className="select-doc-inline-row"><span>상태</span>
          <Select label="상태 변경" listLabel="상태 선택" labelHidden variant="inline" size="medium"
            options={options} value={value} open={open} onOpenChange={setOpen}
            closeOnSelect={false} loading={request !== null} error={error}
            onChange={(next) => { setError(undefined); setRequest(next); }} />
        </div>
        <p className="select-doc-selection" role="status">{request !== null ? '저장 중' : `저장된 값: ${options.find((option) => option.value === value)?.label}`}</p>
      </div>
    </Preview>
    <pre className="select-doc-code"><code>{`<Select label="상태 변경" listLabel="상태 선택"
  labelHidden variant="inline" size="medium"
  options={options} value={savedValue}
  open={open} onOpenChange={setOpen}
  closeOnSelect={false} loading={pending} error={error}
  onChange={requestSave}
/>
// requestSave: 저장 요청 중 pending을 켜요.
// 성공: savedValue를 갱신하고 open을 false로 바꿔요.
// 실패: 기존 savedValue를 유지하고 error를 전달해요.`}</code></pre>
  </div>;
}

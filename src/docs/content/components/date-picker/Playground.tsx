import { useState } from 'react';
import { DatePicker } from '../../../../components/date-picker';
import type { DatePickerRange, DatePickerSelectionMode } from '../../../../components/date-picker';
import { Preview } from '../../../components/Preview';

export const exampleToday = '2026-10-22';
export function Playground() {
  const [mode, setMode] = useState<DatePickerSelectionMode>('single');
  const [single, setSingle] = useState(exampleToday);
  const [range, setRange] = useState<DatePickerRange | null>(null);
  const [multiple, setMultiple] = useState<string[]>([]);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [monday, setMonday] = useState(false);
  const shared = { today: exampleToday, disabled, readOnly, weekStartsOn: monday ? 1 as const : 0 as const, 'aria-label': '일정 날짜' };
  const selectedText = mode === 'single' ? single : mode === 'range' ? range ? `${range.start} → ${range.end ?? '종료일 선택'}` : '시작일을 선택하세요' : multiple.length ? multiple.join(', ') : '날짜를 선택하세요';

  return (
    <div className="date-picker-doc">
      <Preview title="DatePicker" caption="날짜를 고르고 연·월 제목을 눌러 이동해보세요">
        <div className="date-picker-doc-playground">
          <div className="date-picker-doc-calendar">
            {mode === 'single' ? <DatePicker key="single" {...shared} value={single} onChange={setSingle} />
              : mode === 'range' ? <DatePicker key="range" {...shared} selectionMode="range" value={range} onChange={setRange} />
                : <DatePicker key="multiple" {...shared} selectionMode="multiple" value={multiple} onChange={setMultiple} />}
          </div>
          <div className="date-picker-doc-value" role="status"><span>선택한 날짜</span><strong>{selectedText}</strong></div>
        </div>
      </Preview>
      <div className="date-picker-doc-controls">
        <label>선택 방식<select value={mode} onChange={(event) => setMode(event.target.value as DatePickerSelectionMode)}><option value="single">Single · 하루</option><option value="range">Range · 기간</option><option value="multiple">Multiple · 여러 날짜</option></select></label>
        <label className="date-picker-doc-check"><input type="checkbox" checked={monday} onChange={(event) => setMonday(event.target.checked)} />월요일 시작</label>
        <label className="date-picker-doc-check"><input type="checkbox" checked={disabled} onChange={(event) => setDisabled(event.target.checked)} />비활성화</label>
        <label className="date-picker-doc-check"><input type="checkbox" checked={readOnly} onChange={(event) => setReadOnly(event.target.checked)} />읽기 전용</label>
      </div>
      <pre className="date-picker-doc-code"><code>{`<DatePicker
  selectionMode="${mode}"
  value={value}
  onChange={setValue}${monday ? '\n  weekStartsOn={1}' : ''}${disabled ? '\n  disabled' : ''}${readOnly ? '\n  readOnly' : ''}
  aria-label="일정 날짜"
/>`}</code></pre>
      <p className="date-picker-doc-note">미리보기의 오늘은 2026년 10월 22일로 고정했어요. 실제 사용 시 today를 생략하면 기기의 오늘 날짜를 표시해요.</p>
    </div>
  );
}

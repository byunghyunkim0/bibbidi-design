import { useState } from 'react';
import { TextField } from '../../../../../components/text-field';
import { BottomSheet } from '../../../../../components/bottom-sheet';

export function ClearExample() {
  const [value, setValue] = useState('서울');
  const [cleared, setCleared] = useState(false);
  return <div><TextField.Clearable label="관심 지역" labelOption="sustain" placeholder="지역 입력"
    value={value} onChange={(event) => { setValue(event.target.value); setCleared(false); }}
    onClear={() => { setValue(''); setCleared(true); }} help="오른쪽 버튼으로 입력값을 지울 수 있어요." />
    <p className="text-field-doc-note" role="status">{cleared ? '입력값을 지웠어요. 입력 필드에 초점이 돌아와요.' : '입력값이 있을 때 지우기 버튼이 보여요.'}</p></div>;
}
export function PasswordExample() {
  const [visible, setVisible] = useState(false);
  return <TextField.Password label="비밀번호" labelOption="sustain" placeholder="비밀번호 입력" autoComplete="new-password"
    onVisibilityChange={setVisible} help={visible ? '비밀번호가 표시되고 있어요.' : '비밀번호가 가려져 있어요.'} />;
}
export function SelectionExample() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const options = [{ name: '서울', value: '서울' }, { name: '부산', value: '부산' }, { name: '제주', value: '제주' }];
  return <><TextField.Button label="예식 지역" labelOption="sustain" value={value} placeholder="지역 선택"
    aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)} help="필드를 누르면 지역 선택 창이 열려요." />
    <BottomSheet open={open} onClose={() => setOpen(false)} header={<BottomSheet.Header>예식 지역을 골라주세요</BottomSheet.Header>}>
      <BottomSheet.Select aria-label="예식 지역" value={value} options={options} onChange={(next) => { setValue(next); setOpen(false); }} />
    </BottomSheet></>;
}

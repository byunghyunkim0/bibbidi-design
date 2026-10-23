import { useState } from 'react';
import { TextField } from '../../../../../components/text-field';
export function ValidationExample() {
  const [value, setValue] = useState('');
  const [touched, setTouched] = useState(false);
  const invalid = touched && value.trim().length < 2;
  return <TextField label="예약자 이름" labelOption="sustain" placeholder="한 글자를 입력한 뒤 초점을 옮겨보세요"
    value={value} onChange={(event) => setValue(event.target.value)} onBlur={() => setTouched(true)}
    hasError={invalid} help={invalid ? '이름을 두 글자 이상 입력해주세요.' : '입력을 마치면 이름을 확인해요.'} required />;
}

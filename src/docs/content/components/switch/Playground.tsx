import { useState } from 'react';
import { Switch } from '../../../../components/switch';
import { Preview } from '../../../components/Preview';

export function Playground() {
  const [checked, setChecked] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [hasTouchEffect, setHasTouchEffect] = useState(true);

  return (
    <div className="switch-doc">
      <Preview title="Switch" caption="스위치를 누르고 상태와 터치 효과를 바꿔보세요">
        <div className="switch-doc-playground">
          <div className="switch-doc-setting">
            <div className="switch-doc-setting-copy">
              <label htmlFor="switch-playground" className="switch-doc-setting-title">일정 알림</label>
              <p id="switch-playground-description">다가오는 결혼 준비 일정을 알려드려요.</p>
            </div>
            <Switch id="switch-playground" checked={checked} disabled={disabled} hasTouchEffect={hasTouchEffect} onChange={(_, next) => setChecked(next)} aria-describedby="switch-playground-description" />
          </div>
          <p className="switch-doc-selection">현재 상태 <strong>{checked ? '켜짐' : '꺼짐'}</strong></p>
        </div>
      </Preview>
      <div className="switch-doc-controls">
        <label><input type="checkbox" checked={checked} onChange={(event) => setChecked(event.target.checked)} />켜짐</label>
        <label><input type="checkbox" checked={disabled} onChange={(event) => setDisabled(event.target.checked)} />비활성화</label>
        <label><input type="checkbox" checked={hasTouchEffect} onChange={(event) => setHasTouchEffect(event.target.checked)} />터치 효과</label>
      </div>
      <pre className="switch-doc-code"><code>{`const [checked, setChecked] = useState(${checked});

<Switch
  checked={checked}
  onChange={(_, nextChecked) => setChecked(nextChecked)}${disabled ? '\n  disabled' : ''}${hasTouchEffect ? '' : '\n  hasTouchEffect={false}'}
  aria-label="일정 알림"
/>`}</code></pre>
    </div>
  );
}

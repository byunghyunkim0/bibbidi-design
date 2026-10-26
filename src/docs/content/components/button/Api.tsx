const props = [
  ['color', "'primary' | 'dark' | 'danger' | 'light'", "'primary'", '버튼의 의미와 색상'],
  ['variant', "'fill' | 'weak'", "'fill'", '강조 또는 보조 스타일'],
  ['size', "'small' | 'medium' | 'large' | 'xlarge'", "'xlarge'", '최소 높이, 여백, 글자 크기'],
  ['display', "'inline' | 'block' | 'full'", "'inline'", 'inline: 내용 너비 / block: 부모 너비 / full: 부모 너비, 직각 모서리'],
  ['loading', 'boolean', 'false', '너비와 초점을 유지하며 로더 표시, 반복 실행 방지'],
  ['disabled', 'boolean', 'false', '네이티브 비활성화, 초점과 실행 방지'],
  ['type', "'button' | 'submit' | 'reset'", "'button'", 'HTML 버튼 동작'],
  ['children', 'ReactNode', '—', '문구 또는 아이콘을 포함한 내용'],
  ['ref', 'Ref<HTMLButtonElement>', '—', '실제 button 요소 참조'],
];

export function Api() {
  return (
    <div className="button-doc">
      <p className="button-doc-intro">네이티브 <code>button</code> 요소를 렌더링해요. <code>onClick</code>, <code>name</code>, <code>form</code>, <code>aria-*</code>, <code>className</code>, <code>style</code> 등 표준 버튼 속성을 전달할 수 있어요.</p>
      <pre className="button-doc-code"><code>{`import { Button } from './components/button';\nimport type { ButtonProps } from './components/button';\n\n<Button type="submit" display="block" loading={isSaving}>\n  저장하기\n</Button>\n<Button color="dark" variant="weak" onClick={onCancel}>\n  취소하기\n</Button>`}</code></pre>
      <div className="button-doc-table-wrap" tabIndex={0} role="region" aria-label="Button 속성 표">
        <table className="button-doc-table">
          <thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
          <tbody>{props.map(([name, type, defaultValue, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{defaultValue}</code></td><td>{description}</td></tr>)}</tbody>
        </table>
      </div>
      <p><code>Button.Link</code>는 같은 size·color·variant·display를 사용하는 네이티브 a 요소예요. href, target, rel, onClick과 앵커 ref를 전달할 수 있고 라우팅은 호출부에서 연결해요. disabled·loading은 제공하지 않아요.</p>
      <pre className="button-doc-code"><code>{`<Button.Link href="/checklist" size="large">체크리스트로 이동</Button.Link>`}</code></pre>
      <p className="button-doc-note">loading 중에는 disabled를 강제로 설정하지 않아요. aria-disabled="true"로 상태를 알리고 클릭과 기본 제출 동작을 막아요. disabled를 함께 지정하면 네이티브 비활성화도 적용돼요. aria-disabled만 지정해도 실행이 차단돼요.</p>
    </div>
  );
}

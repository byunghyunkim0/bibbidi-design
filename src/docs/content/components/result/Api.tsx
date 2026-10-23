const props = [
  ['title', 'ReactNode', '필수', '결과를 설명하는 제목. 텍스트나 인라인 요소를 전달해요.'],
  ['figure', 'ReactNode', '—', '제목 위의 장식 요소. 래퍼에 aria-hidden과 inert를 적용해요.'],
  ['description', 'ReactNode', '—', '제목 아래의 설명. 문자열의 줄바꿈을 유지해요.'],
  ['button', 'ReactNode', '—', '설명 아래의 액션. Result.Button 또는 링크 등을 전달해요.'],
  ['headingLevel', '1 | 2 | 3 | 4 | 5 | 6', '2', '제목의 HTML 단계. 시각적 크기는 바뀌지 않아요.'],
  ['className / style', 'string / CSSProperties', '—', '루트 section에 적용해요. 화면 높이·위치는 사용처에서 정해요.'],
  ['ref', 'Ref<HTMLElement>', '—', '루트 section 참조. 필요하면 tabIndex={-1}과 함께 초점을 관리해요.'],
];
const buttonProps = [
  ['size', "'small' | 'medium' | 'large' | 'xlarge'", "'medium'", '기존 Button의 크기'],
  ['color', "'primary' | 'dark' | 'danger' | 'light'", "'dark'", '기존 Button의 색상'],
  ['variant', "'fill' | 'weak'", "'weak'", '기존 Button의 표현'],
  ['loading / disabled', 'boolean', 'false', '처리 중 표시 또는 비활성화. loading 중에는 중복 실행을 막아요.'],
  ['onClick', 'MouseEventHandler<HTMLButtonElement>', '—', '재시도나 다음 행동을 연결해요.'],
  ['children', 'ReactNode', '—', '행동을 설명하는 버튼 레이블'],
];

function PropsTable({ rows, label }: { rows: string[][]; label: string }) {
  return <div className="result-doc-table-wrap" tabIndex={0} role="region" aria-label={label}>
    <table className="result-doc-table">
      <thead><tr><th scope="col">속성</th><th scope="col">타입</th><th scope="col">기본값</th><th scope="col">설명</th></tr></thead>
      <tbody>{rows.map(([name, type, value, description]) => <tr key={name}><th scope="row"><code>{name}</code></th><td><code>{type}</code></td><td><code>{value}</code></td><td>{description}</td></tr>)}</tbody>
    </table>
  </div>;
}

export function Api() {
  return <div className="result-doc">
    <p className="result-doc-intro">이 프로젝트에서 제공하는 Result의 인터페이스예요. 루트는 section이며 title 속성과 children을 제외한 표준 HTML 속성을 전달할 수 있어요. aria-labelledby와 aria-describedby는 내부 제목·설명에 자동으로 연결해요.</p>
    <pre className="result-doc-code"><code>{`import { Result } from './components/result';
import type { ResultProps, ResultButtonProps } from './components/result';

<Result
  headingLevel={1}
  title="상담 신청을 보냈어요"
  description="신청 내역에서 업체의 답변을 확인해 주세요."
  button={
    <Result.Button color="primary" variant="fill" onClick={goToRequests}>
      신청 내역 보기
    </Result.Button>
  }
/>`}</code></pre>
    <h3 className="result-doc-subtitle">ResultProps</h3>
    <PropsTable rows={props} label="Result 속성 표" />
    <h3 className="result-doc-subtitle">Result.Button · ResultButtonProps</h3>
    <p className="result-doc-intro">ButtonProps를 그대로 사용하며 크기·색상·표현의 기본값만 달라요. type은 기본 button이고 ref는 HTMLButtonElement를 가리켜요. display, aria-* 등 나머지 옵션은 <a href="#/button">Button 문서</a>를 참고하세요.</p>
    <PropsTable rows={buttonProps} label="Result.Button 속성 표" />
    <p className="result-doc-note">공개 타입: ResultProps, ResultButtonProps. 페이지 이동, 데이터 조회, 오류 복구, 알림과 초점 관리는 사용처가 담당해요. 기본 아이콘이나 성공·오류 variant는 제공하지 않아요.</p>
  </div>;
}

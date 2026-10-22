import { Button } from '../../../../components/button';

export function Layout() {
  return (
    <div className="button-doc">
      <p className="button-doc-intro"><code>inline</code>은 내용만큼, <code>block</code>은 부모 너비만큼 채워요. Bibbidi의 <code>full</code>은 부모 너비를 채우면서 모서리를 없애 가장자리에 붙여 쓸 수 있어요.</p>
      <div className="button-doc-layouts">
        <div><code>inline</code><div className="button-doc-layout-frame"><Button size="large">확인하기</Button></div></div>
        <div><code>block</code><div className="button-doc-layout-frame"><Button display="block" size="large">확인하기</Button></div></div>
        <div><code>full</code><div className="button-doc-layout-frame button-doc-edge"><Button display="full" size="large">확인하기</Button></div></div>
      </div>
    </div>
  );
}

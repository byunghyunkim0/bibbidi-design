import { CircleAlert, Plus, TriangleAlert } from 'lucide-react';
import { statusColors } from './color-data';

const examples = [
  { color: statusColors[0], Icon: Plus, message: '할 일 추가' },
  { color: statusColors[1], Icon: TriangleAlert, message: '일정이 겹쳐요' },
  { color: statusColors[2], Icon: CircleAlert, message: '저장하지 못했어요' },
];

export function StatusColors() {
  return (
    <div className="colors-doc">
      <p className="colors-doc-intro">일반 액션 문구는 진한 중립색, 주의는 진한 주황, 오류는 빨강으로 구분해요. 색 배경이 없어도 의미를 알 수 있도록 아이콘과 구체적인 문구를 함께 사용해요.</p>
      <ul className="colors-doc-status-grid" aria-label="흰 배경 위의 액션과 상태 문구 예시">
        {examples.map(({ color, Icon, message }) => (
          <li key={color.cssVariable}>
            <h3>{color.name}</h3>
            <div className="colors-doc-status-example" style={{ color: `var(${color.cssVariable})` }}>
              <Icon size={18} aria-hidden="true" />
              <span>{message}</span>
            </div>
            <code className="colors-doc-hex">{color.hex}</code>
          </li>
        ))}
      </ul>
    </div>
  );
}

import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Types } from './Types';
import { Grid } from './Grid';
import { Responsive } from './Responsive';
import { Regions } from './Regions';
import { ScreenUsage } from './ScreenUsage';
import { Guidelines } from './Guidelines';
import { Tokens } from './Tokens';
import './layout-doc.css';

export default {
  slug: 'layout', title: 'Layout', category: 'foundations',
  keywords: ['레이아웃', '반응형', '그리드', '중단점', '컨테이너', '화면', '너비', '사이드바', 'layout', 'grid', 'breakpoint', 'margin', 'gutter', 'workspace', 'focus'],
  description: '화면의 목적과 사용 가능한 너비에 맞춰 콘텐츠를 배치하는 기준이에요. 컨테이너·그리드·반응형 규칙으로 탐색과 작업의 흐름을 맞춰요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'layout-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'layout-types', title: '레이아웃 유형', eyebrow: 'LAYOUT TYPES', Content: Types },
      { id: 'layout-grid', title: '그리드와 여백', eyebrow: 'GRID', Content: Grid },
      { id: 'layout-responsive', title: '반응형과 중단점', eyebrow: 'RESPONSIVE', Content: Responsive },
      { id: 'layout-regions', title: '화면 영역', eyebrow: 'REGIONS', Content: Regions },
      { id: 'layout-screens', title: '서비스 화면별 적용', eyebrow: 'SCREEN USAGE', Content: ScreenUsage },
      { id: 'layout-guidelines', title: '적용 원칙', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'layout-tokens', title: '레이아웃 토큰과 적용', eyebrow: 'CSS TOKENS', Content: Tokens }],
  },
} satisfies DocPage;

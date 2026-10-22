import type { DocPage } from '../../../types';
import { BrandColors } from './BrandColors';
import { BasicColors } from './BasicColors';
import { SemanticColors } from './SemanticColors';
import { ColorTokens } from './ColorTokens';
import { StatusColors } from './StatusColors';
import './colors.css';

export default {
  slug: 'colors',
  title: 'Colors',
  category: 'foundations',
  keywords: ['색상', '컬러', '팔레트', '토큰', '골드', '배경', '테두리', '주의', '오류'],
  description: 'Bibbidi의 브랜드 컬러와 화면의 역할별 색상을 확인할 수 있어요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'brand-colors', title: '브랜드 색상', eyebrow: 'BRAND', Content: BrandColors },
      { id: 'status-colors', title: '액션과 상태 색상', eyebrow: 'FOREGROUND', Content: StatusColors },
      { id: 'basic-colors', title: '기본 색상', eyebrow: 'PALETTE', Content: BasicColors },
      { id: 'semantic-colors', title: '역할별 색상', eyebrow: 'SEMANTIC', Content: SemanticColors },
    ],
    api: [
      { id: 'color-tokens', title: '컬러 토큰', eyebrow: 'CSS TOKENS', Content: ColorTokens },
    ],
  },
} satisfies DocPage;

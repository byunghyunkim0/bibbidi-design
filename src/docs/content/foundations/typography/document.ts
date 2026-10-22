import type { DocPage } from '../../../types';
import { FontFamilies } from './FontFamilies';
import { TypeScale } from './TypeScale';
import { Spacing } from './Spacing';
import { Guidelines } from './Guidelines';
import { Migration } from './Migration';
import { TypographyTokens } from './TypographyTokens';
import './typography.css';

export default {
  slug: 'typography',
  title: 'Typography',
  category: 'foundations',
  keywords: ['타이포그래피', '글꼴', '글씨 크기', 'Pretendard', 'Nunito', '폰트', '행간', '자간', 'Spacing', '간격', '여백', 'padding', 'gap', 'margin', 'T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
  description: '제품 UI의 글꼴·크기·행간과 텍스트 주변의 간격을 함께 다뤄요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'font-families', title: '글꼴', eyebrow: 'FONT FAMILY', Content: FontFamilies },
      { id: 'type-scale', title: '글씨 크기와 행간', eyebrow: 'TYPE SCALE', Content: TypeScale },
      { id: 'typography-spacing', title: '간격과 여백', eyebrow: 'SPACING', Content: Spacing },
      { id: 'typography-guidelines', title: '적용 원칙', eyebrow: 'GUIDELINES', Content: Guidelines },
      { id: 'typography-migration', title: '기존 스타일 전환', eyebrow: 'MIGRATION', Content: Migration },
    ],
    api: [
      { id: 'typography-tokens', title: '타이포그래피 토큰', eyebrow: 'CSS TOKENS', Content: TypographyTokens },
    ],
  },
} satisfies DocPage;

import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Appearance } from './Appearance';
import { Sizes } from './Sizes';
import { Usage } from './Usage';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './badge-doc.css';

export default {
  slug: 'badge',
  title: 'Badge',
  category: 'components',
  keywords: ['배지', '뱃지', 'badge', '상태', '라벨', '완료', '추천', 'fill', 'weak'],
  description: '항목의 상태나 특징을 짧은 문구로 보여주는 배지예요. 의미에 맞는 색상과 강조 수준을 선택해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'badge-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'badge-appearance', title: '스타일과 색상', eyebrow: 'VARIANT & COLOR', Content: Appearance },
      { id: 'badge-sizes', title: '크기', eyebrow: 'SIZE', Content: Sizes },
      { id: 'badge-usage', title: '배치와 사용 예시', eyebrow: 'USAGE', Content: Usage },
      { id: 'badge-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'badge-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;

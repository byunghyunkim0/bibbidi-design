import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Usage } from './Usage';
import { Sizes } from './Sizes';
import { Colors } from './Colors';
import { Animation } from './Animation';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './progress-bar-doc.css';

export default {
  slug: 'progress-bar',
  title: 'Progress Bar',
  category: 'components',
  keywords: ['프로그레스', '진행률', '진행도', '진행 바', '완료', 'progress', 'bar'],
  description: '전체 작업 중 얼마나 완료했는지 막대로 보여줘요. 준비 항목의 완료 비율이나 파일 업로드처럼 전체 양을 알 수 있는 작업에 사용해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'progress-bar-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'progress-bar-usage', title: '진행도 표시', eyebrow: 'USAGE', Content: Usage },
      { id: 'progress-bar-sizes', title: '크기', eyebrow: 'SIZE', Content: Sizes },
      { id: 'progress-bar-colors', title: '색상', eyebrow: 'COLOR', Content: Colors },
      { id: 'progress-bar-animation', title: '애니메이션', eyebrow: 'ANIMATION', Content: Animation },
      { id: 'progress-bar-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'progress-bar-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;

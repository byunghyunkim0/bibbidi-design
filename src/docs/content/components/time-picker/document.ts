import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { MinuteStep } from './MinuteStep';
import { Layouts } from './Layouts';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './time-picker-doc.css';

export default {
  slug: 'time-picker',
  title: 'Time Picker',
  category: 'components',
  keywords: ['타임 피커', '시간', '시각', '오전', '오후', '분', '휠', 'time', 'picker', 'wheel'],
  description: '오전·오후, 시, 분을 굴려 상담이나 일정의 시간을 선택해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'time-picker-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'time-picker-minute-step', title: '분 간격', eyebrow: 'MINUTE STEP', Content: MinuteStep },
      { id: 'time-picker-layouts', title: '배치와 확정', eyebrow: 'LAYOUT', Content: Layouts },
      { id: 'time-picker-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'time-picker-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;

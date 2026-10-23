import type { DocPage } from '../../../types';
import { Playground } from './Playground';
import { Types } from './Types';
import { Alert } from './Alert';
import { Confirm } from './Confirm';
import { Content } from './Content';
import { Behavior } from './Behavior';
import { Guidelines } from './Guidelines';
import { Api } from './Api';
import './dialog-doc.css';

export default {
  slug: 'dialog', title: 'Dialog', category: 'components',
  keywords: ['다이얼로그', '모달', '알림', '확인', '취소', '경고', 'AlertDialog', 'ConfirmDialog', 'alert-dialog', 'confirm-dialog', 'dialog'],
  description: '현재 화면 위에서 중요한 내용을 알리거나 실행 여부를 확인해요. 단일 확인은 AlertDialog, 취소와 확인은 ConfirmDialog로 구성해요.',
  status: 'ready',
  sections: {
    overview: [
      { id: 'dialog-preview', title: '미리보기', eyebrow: 'PLAYGROUND', Content: Playground },
      { id: 'dialog-types', title: '종류와 구성', eyebrow: 'ANATOMY', Content: Types },
      { id: 'dialog-alert', title: 'AlertDialog · 단일 확인', eyebrow: 'ALERT', Content: Alert },
      { id: 'dialog-confirm', title: 'ConfirmDialog · 취소와 확인', eyebrow: 'CONFIRM', Content: Confirm },
      { id: 'dialog-content', title: '긴 콘텐츠와 버튼', eyebrow: 'CONTENT', Content: Content },
      { id: 'dialog-behavior', title: '닫기와 렌더링 위치', eyebrow: 'BEHAVIOR', Content: Behavior },
      { id: 'dialog-guidelines', title: '사용과 접근성', eyebrow: 'GUIDELINES', Content: Guidelines },
    ],
    api: [{ id: 'dialog-api', title: '인터페이스', eyebrow: 'API REFERENCE', Content: Api }],
  },
} satisfies DocPage;

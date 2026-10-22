import { Building2, Camera, Flower2, MapPin, Sparkles } from 'lucide-react';
import type { SelectOption } from '../../../../components/select';

export const regions: SelectOption[] = [
  { value: 'seoul', label: '서울', description: '도심 속 다양한 예식 공간', group: '수도권', prefix: <MapPin /> },
  { value: 'gyeonggi', label: '경기', description: '여유로운 정원과 넓은 공간', group: '수도권', prefix: <MapPin /> },
  { value: 'incheon', label: '인천', group: '수도권', prefix: <MapPin /> },
  { value: 'busan', label: '부산', group: '그 외 지역', prefix: <MapPin /> },
  { value: 'jeju', label: '제주', description: '현재 예약을 준비하고 있어요', group: '그 외 지역', disabled: true, prefix: <MapPin /> },
];
export const preparations: SelectOption[] = [
  { value: 'venue', label: '웨딩홀', prefix: <Building2 /> },
  { value: 'studio', label: '스튜디오', prefix: <Camera /> },
  { value: 'dress', label: '드레스', prefix: <Sparkles /> },
  { value: 'flower', label: '플라워', prefix: <Flower2 /> },
];

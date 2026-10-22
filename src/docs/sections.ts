import { PendingApi, PendingGuidelines, PendingPreview, PendingUsage } from './components/PendingContent';
import type { DocPage, DocSectionDefinition, DocTab, TocItem } from './types';

const pendingSections: Record<DocTab, DocSectionDefinition[]> = {
  overview: [
    { id: 'preview', title: '미리보기', eyebrow: 'PREVIEW', Content: PendingPreview },
    { id: 'usage', title: '사용법', eyebrow: 'USAGE', Content: PendingUsage },
    { id: 'guidelines', title: '디자인 가이드', eyebrow: 'GUIDELINES', Content: PendingGuidelines },
  ],
  api: [{ id: 'api', title: '인터페이스', tocTitle: 'API', eyebrow: 'API REFERENCE', Content: PendingApi }],
};

export function getDocSections(page: DocPage): Record<DocTab, DocSectionDefinition[]> {
  return {
    overview: page.sections?.overview ?? pendingSections.overview,
    api: page.sections?.api ?? pendingSections.api,
  };
}

export function getTableOfContents(sections: Record<DocTab, DocSectionDefinition[]>): TocItem[] {
  return [
    { id: 'overview', title: '개요', tab: 'overview' },
    ...sections.overview.map((section) => ({ id: section.id, title: section.tocTitle ?? section.title, tab: 'overview' as const })),
    ...sections.api.map((section) => ({ id: section.id, title: section.tocTitle ?? section.title, tab: 'api' as const })),
  ];
}

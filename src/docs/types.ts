import type { ComponentType } from 'react';

export type DocCategory = 'foundations' | 'components';
export type DocTab = 'overview' | 'api';

export type DocContentProps = { page: DocPage };

export type DocSectionDefinition = {
  /** Unique across both tabs. Use kebab-case; "overview" is reserved for the heading. */
  id: string;
  title: string;
  tocTitle?: string;
  eyebrow?: string;
  Content: ComponentType<DocContentProps>;
};

export type DocPage = {
  slug: string;
  title: string;
  category: DocCategory;
  keywords: string[];
  description?: string;
  status?: 'draft' | 'ready';
  /** Omitted tabs use shared pending sections. An empty array intentionally renders none. */
  sections?: Partial<Record<DocTab, DocSectionDefinition[]>>;
};

export type DocGroup = {
  id: DocCategory;
  title: string;
  eyebrow: string;
  pages: DocPage[];
};

export type TocItem = { id: string; title: string; tab: DocTab };

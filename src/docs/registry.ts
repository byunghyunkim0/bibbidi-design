import colors from './content/foundations/colors/document';
import typography from './content/foundations/typography/document';
import layout from './content/foundations/layout/document';
import composition from './content/foundations/composition/document';
import appLayout from './content/components/app-layout/document';
import pageContainer from './content/components/page-container/document';
import pageHeader from './content/components/page-header/document';
import workspaceLayout from './content/components/workspace-layout/document';
import panel from './content/components/panel/document';
import panelOverlay from './content/components/panel-overlay/document';
import button from './content/components/button/document';
import iconButton from './content/components/icon-button/document';
import textField from './content/components/text-field/document';
import textarea from './content/components/textarea/document';
import checkbox from './content/components/checkbox/document';
import switchDoc from './content/components/switch/document';
import badge from './content/components/badge/document';
import tabs from './content/components/tabs/document';
import segmentedControl from './content/components/segmented-control/document';
import scrollFog from './content/components/scroll-fog/document';
import gridList from './content/components/grid-list/document';
import listRow from './content/components/list-row/document';
import listHeader from './content/components/list-header/document';
import listFooter from './content/components/list-footer/document';
import select from './content/components/select/document';
import menu from './content/components/menu/document';
import popover from './content/components/popover/document';
import topNavigation from './content/components/top-navigation/document';
import selectBox from './content/components/select-box/document';
import datePicker from './content/components/date-picker/document';
import timePicker from './content/components/time-picker/document';
import bottomSheet from './content/components/bottom-sheet/document';
import dialog from './content/components/dialog/document';
import toast from './content/components/toast/document';
import tooltip from './content/components/tooltip/document';
import stepper from './content/components/stepper/document';
import progressBar from './content/components/progress-bar/document';
import loader from './content/components/loader/document';
import result from './content/components/result/document';
import accordion from './content/components/accordion/document';
import type { DocGroup, DocPage } from './types';

// Register a document once. This order drives navigation, search, and previous/next links.
const documents: DocPage[] = [
  colors, typography, layout, composition,
  appLayout, pageContainer, pageHeader, workspaceLayout, panel, panelOverlay, button, iconButton, textField, textarea, checkbox, switchDoc,
  badge, tabs, segmentedControl, accordion, scrollFog, gridList, listHeader, listRow, listFooter, select, menu, popover, topNavigation, selectBox, datePicker, timePicker, dialog, bottomSheet, toast, tooltip, stepper, progressBar, loader, result,
];

const categories: Omit<DocGroup, 'pages'>[] = [
  { id: 'foundations', title: '파운데이션', eyebrow: 'FOUNDATIONS' },
  { id: 'components', title: '컴포넌트', eyebrow: 'COMPONENTS' },
];

export const groups: DocGroup[] = categories.map((group) => ({
  ...group, pages: documents.filter((page) => page.category === group.id),
}));

export const pages = groups.flatMap((group) => group.pages);

export function getPage(slug: string) {
  return pages.find((page) => page.slug === slug);
}

export function getGroup(page: DocPage) {
  return groups.find((group) => group.id === page.category)!;
}

export function searchGroups(query: string): DocGroup[] {
  const term = query.toLowerCase().trim();
  return groups.map((group) => ({
    ...group,
    pages: group.pages.filter((page) => `${page.title} ${page.keywords.join(' ')}`.toLowerCase().includes(term)),
  }));
}

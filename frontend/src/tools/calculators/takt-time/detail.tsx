import type { ToolPageDetail } from '@/tools/page-detail';
import { TaktTimeGuideArticle } from './TaktTimeGuideArticle';
import { TAKT_FAQS, TAKT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the production pace needed to meet demand—simple, batch, or weekly—from available productive time and customer requirements.',
  asideAriaLabel: 'Interactive Takt Time Calculator',
  tocItems: TAKT_TOC_ITEMS,
  GuideArticle: TaktTimeGuideArticle,
  faqs: TAKT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


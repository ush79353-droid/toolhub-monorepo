import type { ToolPageDetail } from '@/tools/page-detail';
import { WitcherGuideArticle } from './WitcherGuideArticle';
import { WITCHER_FAQS, WITCHER_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Plan your Witcher reading order, estimate time from your pace, and project a finish date—unofficial fan planner, not an official product.',
  asideAriaLabel: 'Interactive The Witcher Calculator',
  tocItems: WITCHER_TOC_ITEMS,
  GuideArticle: WitcherGuideArticle,
  faqs: WITCHER_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


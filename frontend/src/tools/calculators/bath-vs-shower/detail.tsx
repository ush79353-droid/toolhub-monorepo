import type { ToolPageDetail } from '@/tools/page-detail';
import { BathVsShowerGuideArticle } from './BathVsShowerGuideArticle';
import { BVS_FAQS, BVS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compare bath and shower water use, heating energy, and utility costs—with clear per-event results, habit totals, and equal-frequency substitution savings.',
  asideAriaLabel: 'Interactive Bath vs Shower Calculator',
  tocItems: BVS_TOC_ITEMS,
  GuideArticle: BathVsShowerGuideArticle,
  faqs: BVS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


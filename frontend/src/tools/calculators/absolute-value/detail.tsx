import type { ToolPageDetail } from '@/tools/page-detail';
import { AbsoluteValueGuideArticle } from './AbsoluteValueGuideArticle';
import { AV_FAQS, AV_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find |x| instantly — the non-negative distance from a number to zero — with piecewise steps and absolute-value graphs.',
  asideAriaLabel: 'Interactive Absolute Value Calculator',
  tocItems: AV_TOC_ITEMS,
  GuideArticle: AbsoluteValueGuideArticle,
  faqs: AV_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

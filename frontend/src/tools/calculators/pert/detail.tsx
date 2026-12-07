import type { ToolPageDetail } from '@/tools/page-detail';
import { PertGuideArticle } from './PertGuideArticle';
import { PERT_FAQS, PERT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate expected duration from optimistic, most probable, and pessimistic times—plus Z-score and on-time probability under a normal approximation.',
  asideAriaLabel: 'Interactive PERT Calculator',
  tocItems: PERT_TOC_ITEMS,
  GuideArticle: PertGuideArticle,
  faqs: PERT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


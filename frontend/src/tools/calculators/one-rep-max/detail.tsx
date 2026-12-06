import type { ToolPageDetail } from '@/tools/page-detail';
import { OneRepMaxGuideArticle } from './OneRepMaxGuideArticle';
import { ONE_RM_FAQS, ONE_RM_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate one-rep max with the Epley formula or NSCA squat/bench/deadlift coefficients. Training planning aid — not a max-attempt prescription.',
  asideAriaLabel: 'Interactive One-Rep Max Calculator',
  tocItems: ONE_RM_TOC_ITEMS,
  GuideArticle: OneRepMaxGuideArticle,
  faqs: ONE_RM_FAQS,
  countryRules: null,
};

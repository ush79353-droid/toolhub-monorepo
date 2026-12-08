import type { ToolPageDetail } from '@/tools/page-detail';
import { GuineaPigAgeGuideArticle } from './GuineaPigAgeGuideArticle';
import { GUINEA_PIG_AGE_FAQS, GUINEA_PIG_AGE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert guinea pig age to an approximate human-year equivalent.',
  asideAriaLabel: 'Interactive Guinea Pig Age Calculator',
  tocItems: GUINEA_PIG_AGE_TOC,
  GuideArticle: GuineaPigAgeGuideArticle,
  faqs: GUINEA_PIG_AGE_FAQS,
  countryRules: null,
};

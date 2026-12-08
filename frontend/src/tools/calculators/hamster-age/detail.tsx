import type { ToolPageDetail } from '@/tools/page-detail';
import { HamsterAgeGuideArticle } from './HamsterAgeGuideArticle';
import { HAMSTER_AGE_FAQS, HAMSTER_AGE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert hamster age to an approximate human-year equivalent.',
  asideAriaLabel: 'Interactive Hamster Age Calculator',
  tocItems: HAMSTER_AGE_TOC,
  GuideArticle: HamsterAgeGuideArticle,
  faqs: HAMSTER_AGE_FAQS,
  countryRules: null,
};

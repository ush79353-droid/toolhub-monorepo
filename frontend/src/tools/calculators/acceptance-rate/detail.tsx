import type { ToolPageDetail } from '@/tools/page-detail';
import { AcceptanceRateGuideArticle } from './AcceptanceRateGuideArticle';
import {
  ACCEPTANCE_RATE_FAQS,
  ACCEPTANCE_RATE_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate acceptance and rejection rates, reverse-solve applicant counts, compare hypothetical yearly rates, and explore admission scenarios—without treating results as personal admission odds.',
  asideAriaLabel: 'Interactive Acceptance Rate Calculator',
  tocItems: ACCEPTANCE_RATE_TOC_ITEMS,
  GuideArticle: AcceptanceRateGuideArticle,
  faqs: ACCEPTANCE_RATE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

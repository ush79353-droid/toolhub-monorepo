import type { ToolPageDetail } from '@/tools/page-detail';
import { PercentErrorGuideArticle } from './PercentErrorGuideArticle';
import { PE_FAQS, PE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Measure how far an observed value sits from an accepted true value — absolute error, relative error, and percent error with clear steps.',
  asideAriaLabel: 'Interactive Percent Error Calculator',
  tocItems: PE_TOC_ITEMS,
  GuideArticle: PercentErrorGuideArticle,
  faqs: PE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

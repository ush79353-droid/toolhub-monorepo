import type { ToolPageDetail } from '@/tools/page-detail';
import { CrosstalkGuideArticle } from './CrosstalkGuideArticle';
import { XT_FAQS, XT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate near-end crosstalk (NEXT) for microstrip or stripline couples from rise time, voltage, parallel length, height, spacing, and dielectric—Vc = K · Vs.',
  asideAriaLabel: 'Interactive Crosstalk Calculator',
  tocItems: XT_TOC_ITEMS,
  GuideArticle: CrosstalkGuideArticle,
  faqs: XT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


import type { ToolPageDetail } from '@/tools/page-detail';
import { ToothpasteGuideArticle } from './ToothpasteGuideArticle';
import { TP_FAQS, TP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate how long a toothpaste tube lasts, household consumption, and costs from capacity, wastage, and brushing habits—planning math with labeled portion assumptions, not personalized dental advice.',
  asideAriaLabel: 'Interactive Toothpaste Calculator',
  tocItems: TP_TOC_ITEMS,
  GuideArticle: ToothpasteGuideArticle,
  faqs: TP_FAQS,
  countryRules: null,
};

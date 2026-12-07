import type { ToolPageDetail } from '@/tools/page-detail';
import { ElapsedTimeGuideArticle } from './ElapsedTimeGuideArticle';
import { ET_FAQS, ET_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate elapsed time between two times in hours, minutes, and seconds—including overnight spans.',
  asideAriaLabel: 'Interactive Elapsed Time Calculator',
  tocItems: ET_TOC_ITEMS,
  GuideArticle: ElapsedTimeGuideArticle,
  faqs: ET_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


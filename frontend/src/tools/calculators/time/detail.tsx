import type { ToolPageDetail } from '@/tools/page-detail';
import { TimeGuideArticle } from './TimeGuideArticle';
import { TC_FAQS, TC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'A free online Time Calculator to add, subtract, multiply, and divide hours, minutes, and seconds.',
  asideAriaLabel: 'Interactive Time Calculator',
  tocItems: TC_TOC_ITEMS,
  GuideArticle: TimeGuideArticle,
  faqs: TC_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


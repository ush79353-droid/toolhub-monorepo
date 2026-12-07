import type { ToolPageDetail } from '@/tools/page-detail';
import { TimeAdderGuideArticle } from './TimeAdderGuideArticle';
import { TIME_ADDER_FAQS, TIME_ADDER_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Add hours, minutes, and seconds across up to 20 time values and get the total duration instantly.',
  asideAriaLabel: 'Interactive Time Adder Calculator',
  tocItems: TIME_ADDER_TOC_ITEMS,
  GuideArticle: TimeAdderGuideArticle,
  faqs: TIME_ADDER_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


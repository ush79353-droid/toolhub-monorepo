import type { ToolPageDetail } from '@/tools/page-detail';
import { TimeToDecimalGuideArticle } from './TimeToDecimalGuideArticle';
import { TTD_FAQS, TTD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert hours, minutes, and seconds into decimal time values with this free online calculator.',
  asideAriaLabel: 'Interactive Time to Decimal Calculator',
  tocItems: TTD_TOC_ITEMS,
  GuideArticle: TimeToDecimalGuideArticle,
  faqs: TTD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


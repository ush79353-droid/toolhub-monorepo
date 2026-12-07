import type { ToolPageDetail } from '@/tools/page-detail';
import { HoursToDecimalGuideArticle } from './HoursToDecimalGuideArticle';
import { HTD_FAQS, HTD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert hours, minutes, and seconds into decimal time—or convert decimal hours back into clock time.',
  asideAriaLabel: 'Interactive Hours to Decimal Calculator',
  tocItems: HTD_TOC_ITEMS,
  GuideArticle: HoursToDecimalGuideArticle,
  faqs: HTD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


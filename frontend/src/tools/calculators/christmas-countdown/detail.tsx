import type { ToolPageDetail } from '@/tools/page-detail';
import { ChristmasCountdownGuideArticle } from './ChristmasCountdownGuideArticle';
import { CCD_FAQS, CCD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Pick a date and see how many calendar days remain until the next December 25—automatically rolling to next year after Christmas.',
  asideAriaLabel: 'Interactive Christmas Countdown Calculator',
  tocItems: CCD_TOC_ITEMS,
  GuideArticle: ChristmasCountdownGuideArticle,
  faqs: CCD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


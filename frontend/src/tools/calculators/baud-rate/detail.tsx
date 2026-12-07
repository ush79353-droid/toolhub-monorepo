import type { ToolPageDetail } from '@/tools/page-detail';
import { BaudRateGuideArticle } from './BaudRateGuideArticle';
import { BR_FAQS, BR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate baud rate from bit rate, ideal ASK bandwidth, an educational FSK model, or convert baud to symbol frequency—with clear bit vs symbol distinction.',
  asideAriaLabel: 'Interactive Baud Rate Calculator',
  tocItems: BR_TOC_ITEMS,
  GuideArticle: BaudRateGuideArticle,
  faqs: BR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


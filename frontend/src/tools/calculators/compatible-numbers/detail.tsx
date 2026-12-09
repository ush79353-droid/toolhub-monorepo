import type { ToolPageDetail } from '@/tools/page-detail';
import { CompatibleNumbersGuideArticle } from './CompatibleNumbersGuideArticle';
import { CN_FAQS, CN_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find mentally friendly compatible numbers for +, −, ×, and ÷ — then compare the estimate with the exact result.',
  asideAriaLabel: 'Interactive Compatible Numbers Calculator',
  tocItems: CN_TOC_ITEMS,
  GuideArticle: CompatibleNumbersGuideArticle,
  faqs: CN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

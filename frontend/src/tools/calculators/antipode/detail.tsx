import type { ToolPageDetail } from '@/tools/page-detail';
import { AntipodeGuideArticle } from './AntipodeGuideArticle';
import { AP_FAQS, AP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find the point opposite yours on Earth—enter latitude and longitude in decimal degrees for antipodal coordinates.',
  asideAriaLabel: 'Interactive Antipode Calculator',
  tocItems: AP_TOC_ITEMS,
  GuideArticle: AntipodeGuideArticle,
  faqs: AP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


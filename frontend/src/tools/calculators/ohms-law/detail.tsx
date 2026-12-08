import type { ToolPageDetail } from '@/tools/page-detail';
import { OhmsLawGuideArticle } from './OhmsLawGuideArticle';
import { OHMS_LAW_FAQS, OHMS_LAW_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Enter any two of voltage, current, resistance, and power to solve the other Ohm’s Law values with unit conversion.',
  asideAriaLabel: 'Interactive Ohms Law Calculator',
  tocItems: OHMS_LAW_TOC_ITEMS,
  GuideArticle: OhmsLawGuideArticle,
  faqs: OHMS_LAW_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { PetSitterRatesGuideArticle } from './PetSitterRatesGuideArticle';
import { PET_SITTER_RATES_FAQS, PET_SITTER_RATES_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate hourly pet sitting rate from total cost, hours, and days.',
  asideAriaLabel: 'Interactive Pet Sitter Rates Calculator',
  tocItems: PET_SITTER_RATES_TOC,
  GuideArticle: PetSitterRatesGuideArticle,
  faqs: PET_SITTER_RATES_FAQS,
  countryRules: null,
};

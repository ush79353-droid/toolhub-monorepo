import type { ToolPageDetail } from '@/tools/page-detail';
import { SodGuideArticle } from './SodGuideArticle';
import { SOD_FAQS, SOD_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate sod rolls and PKR cost from field size, waste, and roll size.',
  asideAriaLabel: 'Interactive Sod Calculator',
  tocItems: SOD_TOC,
  GuideArticle: SodGuideArticle,
  faqs: SOD_FAQS,
  countryRules: null,
};

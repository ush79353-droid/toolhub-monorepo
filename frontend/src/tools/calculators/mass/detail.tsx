import type { ToolPageDetail } from '@/tools/page-detail';
import { MassGuideArticle } from './MassGuideArticle';
import { MASS_FAQS, MASS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'This is a basic mass calculator based on density and volume. This calculator takes and generates results of many common units.',
  asideAriaLabel: 'Interactive Mass Calculator',
  tocItems: MASS_TOC_ITEMS,
  GuideArticle: MassGuideArticle,
  faqs: MASS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

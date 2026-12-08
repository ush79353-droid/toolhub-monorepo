import type { ToolPageDetail } from '@/tools/page-detail';
import { GasMileageGuideArticle } from './GasMileageGuideArticle';
import { GAS_MILEAGE_FAQS, GAS_MILEAGE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate gas mileage from odometer readings and fuel added, with optional fuel cost — US, metric, or custom units.',
  asideAriaLabel: 'Interactive Gas Mileage Calculator',
  tocItems: GAS_MILEAGE_TOC_ITEMS,
  GuideArticle: GasMileageGuideArticle,
  faqs: GAS_MILEAGE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

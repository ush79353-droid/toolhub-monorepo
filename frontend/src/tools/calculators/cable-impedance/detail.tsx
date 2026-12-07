import type { ToolPageDetail } from '@/tools/page-detail';
import { CableImpedanceGuideArticle } from './CableImpedanceGuideArticle';
import { CI_FAQS, CI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate characteristic impedance, capacitance, inductance, and propagation delay for coaxial and idealized twisted-pair geometries.',
  asideAriaLabel: 'Interactive Cable Impedance Calculator',
  tocItems: CI_TOC_ITEMS,
  GuideArticle: CableImpedanceGuideArticle,
  faqs: CI_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


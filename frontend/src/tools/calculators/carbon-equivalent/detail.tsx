import type { ToolPageDetail } from '@/tools/page-detail';
import { CarbonEquivalentGuideArticle } from './CarbonEquivalentGuideArticle';
import {
  CARBON_EQUIVALENT_FAQS,
  CARBON_EQUIVALENT_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate steel carbon equivalents (AWS, IIW, JWES) and Ito–Bessyo Pcm from alloy wt %. Educational estimate only.',
  asideAriaLabel: 'Interactive Carbon Equivalent Calculator',
  tocItems: CARBON_EQUIVALENT_TOC,
  GuideArticle: CarbonEquivalentGuideArticle,
  faqs: CARBON_EQUIVALENT_FAQS,
  countryRules: null,
};

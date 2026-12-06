import type { ToolPageDetail } from '@/tools/page-detail';
import { BoilerSizeGuideArticle } from './BoilerSizeGuideArticle';
import { BOILER_SIZE_FAQS, BOILER_SIZE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate a preliminary minimum boiler output in kW from type, property age, and rooms. Not a heat-loss survey.',
  asideAriaLabel: 'Interactive Boiler Size Calculator',
  tocItems: BOILER_SIZE_TOC,
  GuideArticle: BoilerSizeGuideArticle,
  faqs: BOILER_SIZE_FAQS,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { GeneratorWattageGuideArticle } from './GeneratorWattageGuideArticle';
import { GENERATOR_FAQS, GENERATOR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate generator size from appliance running watts and starting/surge watts—with staggered or group startup scenarios, safety margins, optional kVA, and compatibility checks.',
  asideAriaLabel: 'Interactive Generator Wattage Calculator',
  tocItems: GENERATOR_TOC_ITEMS,
  GuideArticle: GeneratorWattageGuideArticle,
  faqs: GENERATOR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


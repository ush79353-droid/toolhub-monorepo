import type { ToolPageDetail } from '@/tools/page-detail';
import { EngineHorsepowerGuideArticle } from './EngineHorsepowerGuideArticle';
import { ENGINE_HP_FAQS, ENGINE_HP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate engine horsepower from vehicle weight plus quarter-mile elapsed time or trap speed. Include driver and cargo; results are estimates only.',
  asideAriaLabel: 'Interactive Engine Horsepower Calculator',
  tocItems: ENGINE_HP_TOC_ITEMS,
  GuideArticle: EngineHorsepowerGuideArticle,
  faqs: ENGINE_HP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

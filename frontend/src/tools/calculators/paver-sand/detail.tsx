import type { ToolPageDetail } from '@/tools/page-detail';
import { PaverSandGuideArticle } from './PaverSandGuideArticle';
import { PAVER_SAND_FAQS, PAVER_SAND_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate paver bedding sand volume, weight, and cost. Educational estimate only.',
  asideAriaLabel: 'Interactive Paver Sand Calculator',
  tocItems: PAVER_SAND_TOC,
  GuideArticle: PaverSandGuideArticle,
  faqs: PAVER_SAND_FAQS,
  countryRules: null,
};

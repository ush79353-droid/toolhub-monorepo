import type { ToolPageDetail } from '@/tools/page-detail';
import { SandGuideArticle } from './SandGuideArticle';
import { SAND_FAQS, SAND_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate sand volume, tonnes, and optional PKR cost for excavations and fills. Educational estimate only.',
  asideAriaLabel: 'Interactive Sand Calculator',
  tocItems: SAND_TOC,
  GuideArticle: SandGuideArticle,
  faqs: SAND_FAQS,
  countryRules: null,
};

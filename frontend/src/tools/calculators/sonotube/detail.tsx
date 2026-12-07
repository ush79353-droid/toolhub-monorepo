import type { ToolPageDetail } from '@/tools/page-detail';
import { SonotubeGuideArticle } from './SonotubeGuideArticle';
import { SONOTUBE_FAQS, SONOTUBE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate Sonotube concrete volume and premixed bags or a simple site mix. Educational estimate only.',
  asideAriaLabel: 'Interactive Sonotube Calculator',
  tocItems: SONOTUBE_TOC,
  GuideArticle: SonotubeGuideArticle,
  faqs: SONOTUBE_FAQS,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { RipRapGuideArticle } from './RipRapGuideArticle';
import { RIP_RAP_FAQS, RIP_RAP_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate Isbash rip rap D50 and optional rock volume/weight. Preliminary educational estimate only.',
  asideAriaLabel: 'Interactive Rip Rap Calculator',
  tocItems: RIP_RAP_TOC,
  GuideArticle: RipRapGuideArticle,
  faqs: RIP_RAP_FAQS,
  countryRules: null,
};

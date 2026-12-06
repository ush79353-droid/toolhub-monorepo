import type { ToolPageDetail } from '@/tools/page-detail';
import { PeaGravelGuideArticle } from './PeaGravelGuideArticle';
import { PEA_GRAVEL_FAQS, PEA_GRAVEL_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate pea gravel volume, tonnes, and optional PKR cost for beds and paths.',
  asideAriaLabel: 'Interactive Pea Gravel Calculator',
  tocItems: PEA_GRAVEL_TOC,
  GuideArticle: PeaGravelGuideArticle,
  faqs: PEA_GRAVEL_FAQS,
  countryRules: null,
};

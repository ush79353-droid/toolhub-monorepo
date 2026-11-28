import type { ToolPageDetail } from '@/tools/page-detail';
import { NedocsGuideArticle } from './NedocsGuideArticle';
import { NEDOCS_FAQS, NEDOCS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate ED overcrowding with the Weiss National Emergency Department Overcrowding Scale.',
  asideAriaLabel: 'Interactive NEDOCS calculator',
  tocItems: NEDOCS_TOC_ITEMS,
  GuideArticle: NedocsGuideArticle,
  faqs: NEDOCS_FAQS,
  countryRules: null,
};

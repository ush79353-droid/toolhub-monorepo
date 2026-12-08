import type { ToolPageDetail } from '@/tools/page-detail';
import { RatCageGuideArticle } from './RatCageGuideArticle';
import { RAT_CAGE_FAQS, RAT_CAGE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate maximum rats for a cage from volume and space-per-rat guidance.',
  asideAriaLabel: 'Interactive Rat Cage Calculator',
  tocItems: RAT_CAGE_TOC,
  GuideArticle: RatCageGuideArticle,
  faqs: RAT_CAGE_FAQS,
  countryRules: null,
};

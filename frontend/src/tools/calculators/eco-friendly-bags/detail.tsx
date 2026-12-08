import type { ToolPageDetail } from '@/tools/page-detail';
import { EcoFriendlyBagsGuideArticle } from './EcoFriendlyBagsGuideArticle';
import { ECO_FRIENDLY_BAGS_FAQS, ECO_FRIENDLY_BAGS_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compare bag carbon break-even reuse counts across plastic, paper, reusable, and cotton.',
  asideAriaLabel: 'Interactive Eco-Friendly Bags Calculator',
  tocItems: ECO_FRIENDLY_BAGS_TOC,
  GuideArticle: EcoFriendlyBagsGuideArticle,
  faqs: ECO_FRIENDLY_BAGS_FAQS,
  countryRules: null,
};

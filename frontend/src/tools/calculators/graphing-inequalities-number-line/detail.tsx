import type { ToolPageDetail } from '@/tools/page-detail';
import { GraphingInequalitiesGuideArticle } from './GraphingInequalitiesGuideArticle';
import { GI_FAQS, GI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Graph one-variable inequalities on a number line — open/closed endpoints, compound AND/OR, interval and set-builder notation.',
  asideAriaLabel: 'Interactive Graphing Inequalities on a Number Line Calculator',
  tocItems: GI_TOC_ITEMS,
  GuideArticle: GraphingInequalitiesGuideArticle,
  faqs: GI_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

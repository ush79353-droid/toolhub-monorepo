import type { ToolPageDetail } from '@/tools/page-detail';
import { DrakeLoveGuideArticle } from './DrakeLoveGuideArticle';
import { DRAKE_LOVE_FAQS, DRAKE_LOVE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Explore a Drake-equation-inspired estimate of your potential dating pool using population and compatibility assumptions you control.',
  asideAriaLabel: 'Interactive Drake Equation for Love Calculator',
  tocItems: DRAKE_LOVE_TOC_ITEMS,
  GuideArticle: DrakeLoveGuideArticle,
  faqs: DRAKE_LOVE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


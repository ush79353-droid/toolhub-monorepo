import type { ToolPageDetail } from '@/tools/page-detail';
import { RoundPenGuideArticle } from './RoundPenGuideArticle';
import { ROUND_PEN_FAQS, ROUND_PEN_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate round pen circumference and how many panels you need for a given panel length.',
  asideAriaLabel: 'Interactive Round Pen Calculator',
  tocItems: ROUND_PEN_TOC,
  GuideArticle: RoundPenGuideArticle,
  faqs: ROUND_PEN_FAQS,
  countryRules: null,
};

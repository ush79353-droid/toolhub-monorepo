import type { ToolPageDetail } from '@/tools/page-detail';
import { DescartesRuleOfSignsGuideArticle } from './DescartesRuleOfSignsGuideArticle';
import { DR_FAQS, DR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Count sign changes in P(x) and P(−x) to list possible positive and negative real root counts — plus a bound on non-real roots.',
  asideAriaLabel: "Interactive Descartes' Rule of Signs Calculator",
  tocItems: DR_TOC_ITEMS,
  GuideArticle: DescartesRuleOfSignsGuideArticle,
  faqs: DR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

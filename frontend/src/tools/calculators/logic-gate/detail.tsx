import type { ToolPageDetail } from '@/tools/page-detail';
import { LogicGateGuideArticle } from './LogicGateGuideArticle';
import { LG_FAQS, LG_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Select AND, OR, NOT, NAND, NOR, XOR, XNOR, or BUFFER—set binary inputs and see live output, Boolean expression, SVG symbol, and truth table.',
  asideAriaLabel: 'Interactive Logic Gate Calculator',
  tocItems: LG_TOC_ITEMS,
  GuideArticle: LogicGateGuideArticle,
  faqs: LG_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


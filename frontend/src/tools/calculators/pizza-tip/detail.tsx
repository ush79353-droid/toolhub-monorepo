import type { ToolPageDetail } from '@/tools/page-detail';
import { PizzaTipGuideArticle } from './PizzaTipGuideArticle';
import { PIZZA_TIP_FAQS, PIZZA_TIP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate a pizza tip from service quality and delivery, then see the total and optional equal split—guidelines, not mandates.',
  asideAriaLabel: 'Interactive Pizza Tip Calculator',
  tocItems: PIZZA_TIP_TOC_ITEMS,
  GuideArticle: PizzaTipGuideArticle,
  faqs: PIZZA_TIP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


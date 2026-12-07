import type { ToolPageDetail } from '@/tools/page-detail';
import { BeanBagFillingGuideArticle } from './BeanBagFillingGuideArticle';
import { BEAN_BAG_FILLING_FAQS, BEAN_BAG_FILLING_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate bean bag filling volume, weight, package quantity, and refill needs from dimensions and bulk density.',
  asideAriaLabel: 'Interactive Bean Bag Filling Calculator',
  tocItems: BEAN_BAG_FILLING_TOC_ITEMS,
  GuideArticle: BeanBagFillingGuideArticle,
  faqs: BEAN_BAG_FILLING_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


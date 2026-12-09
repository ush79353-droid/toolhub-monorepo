import type { ToolPageDetail } from '@/tools/page-detail';
import { ComplexNumberGuideArticle } from './ComplexNumberGuideArticle';
import { CN_FAQS, CN_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Add, subtract, multiply, divide, and apply conjugate, modulus, power, and log on a + bi — with polar form and precision.',
  asideAriaLabel: 'Interactive Complex Number Calculator',
  tocItems: CN_TOC_ITEMS,
  GuideArticle: ComplexNumberGuideArticle,
  faqs: CN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

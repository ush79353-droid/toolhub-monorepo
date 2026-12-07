import type { ToolPageDetail } from '@/tools/page-detail';
import { AgeOnOtherPlanetsGuideArticle } from './AgeOnOtherPlanetsGuideArticle';
import { AOP_FAQS, AOP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert your Earth age into approximate years on Mercury, Venus, Mars, Jupiter, Saturn, Uranus, and Neptune using each planet’s orbital period.',
  asideAriaLabel: 'Interactive Age on Other Planets Calculator',
  tocItems: AOP_TOC_ITEMS,
  GuideArticle: AgeOnOtherPlanetsGuideArticle,
  faqs: AOP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


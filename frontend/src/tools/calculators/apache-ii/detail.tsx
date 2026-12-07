import type { ToolPageDetail } from '@/tools/page-detail';
import { ApacheIiGuideArticle } from './ApacheIiGuideArticle';
import { APACHE_II_FAQS, APACHE_II_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational Knaus APACHE II severity score from physiology, age, and chronic health — not an individual mortality prediction.',
  asideAriaLabel: 'Interactive APACHE II Calculator',
  tocItems: APACHE_II_TOC_ITEMS,
  GuideArticle: ApacheIiGuideArticle,
  faqs: APACHE_II_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


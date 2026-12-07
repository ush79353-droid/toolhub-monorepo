import type { ToolPageDetail } from '@/tools/page-detail';
import { BabyAgeGuideArticle } from './BabyAgeGuideArticle';
import { BA_FAQS, BA_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    "Calculate your baby's exact age in years, months, weeks, and days. Discover age milestones and explore a baby month calendar.",
  asideAriaLabel: 'Interactive Baby Age Calculator',
  tocItems: BA_TOC_ITEMS,
  GuideArticle: BabyAgeGuideArticle,
  faqs: BA_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


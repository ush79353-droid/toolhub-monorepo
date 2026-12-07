import type { ToolPageDetail } from '@/tools/page-detail';
import { PricePerOunceGuideArticle } from './PricePerOunceGuideArticle';
import { PPO_FAQS, PPO_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate price per ounce, compare product costs by weight, and find the cheaper option with Omega’s free calculator.',
  asideAriaLabel: 'Interactive Price per Ounce Calculator',
  tocItems: PPO_TOC_ITEMS,
  GuideArticle: PricePerOunceGuideArticle,
  faqs: PPO_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


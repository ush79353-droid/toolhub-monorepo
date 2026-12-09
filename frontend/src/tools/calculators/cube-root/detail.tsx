import type { ToolPageDetail } from '@/tools/page-detail';
import { CubeRootGuideArticle } from './CubeRootGuideArticle';
import { CR_FAQS, CR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the real cube root ∛x — perfect cubes, decimals, negatives, simplified radicals, and a graph of y = ∛x.',
  asideAriaLabel: 'Interactive Cube Root Calculator',
  tocItems: CR_TOC_ITEMS,
  GuideArticle: CubeRootGuideArticle,
  faqs: CR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

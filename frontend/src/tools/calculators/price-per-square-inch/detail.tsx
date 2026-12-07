import type { ToolPageDetail } from '@/tools/page-detail';
import { PricePerSquareInchGuideArticle } from './PricePerSquareInchGuideArticle';
import { PSI_FAQS, PSI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate price per square inch using flat area and total cost. Compare two options and find the cheaper price per unit area.',
  asideAriaLabel: 'Interactive Price Per Square Inch Calculator',
  tocItems: PSI_TOC_ITEMS,
  GuideArticle: PricePerSquareInchGuideArticle,
  faqs: PSI_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


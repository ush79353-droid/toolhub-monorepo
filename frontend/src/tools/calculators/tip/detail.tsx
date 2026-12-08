import type { ToolPageDetail } from '@/tools/page-detail';
import { TipGuideArticle } from './TipGuideArticle';
import { TIP_FAQS, TIP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'The Tip Calculator calculates tip amounts for various percentages of the cost of the service, and also provides a total amount that includes the tip. In the U.S., a tip of 15% of the before-tax meal price is typically expected.',
  asideAriaLabel: 'Interactive tip calculator',
  tocItems: TIP_TOC_ITEMS,
  GuideArticle: TipGuideArticle,
  faqs: TIP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

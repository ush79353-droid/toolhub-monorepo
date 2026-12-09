import type { ToolPageDetail } from '@/tools/page-detail';
import { DecimalToPercentGuideArticle } from './DecimalToPercentGuideArticle';
import { DTP_FAQS, DTP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert any decimal into a percentage instantly — or expand the reverse panel to turn a percentage back into a decimal.',
  asideAriaLabel: 'Interactive Decimal to Percent Converter',
  tocItems: DTP_TOC_ITEMS,
  GuideArticle: DecimalToPercentGuideArticle,
  faqs: DTP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

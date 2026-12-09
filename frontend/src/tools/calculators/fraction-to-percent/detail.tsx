import type { ToolPageDetail } from '@/tools/page-detail';
import { FractionToPercentGuideArticle } from './FractionToPercentGuideArticle';
import { FTP_FAQS, FTP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert a fraction into a percentage — or a percentage back into a simplified fraction — with decimal equivalents and step-by-step math.',
  asideAriaLabel: 'Interactive Fraction to Percent Calculator',
  tocItems: FTP_TOC_ITEMS,
  GuideArticle: FractionToPercentGuideArticle,
  faqs: FTP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

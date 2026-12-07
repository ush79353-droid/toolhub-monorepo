import type { ToolPageDetail } from '@/tools/page-detail';
import { InchesToRingSizeGuideArticle } from './InchesToRingSizeGuideArticle';
import { IRS_FAQS, IRS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert inches (or mm/cm) inside diameter or circumference into international ring sizes.',
  asideAriaLabel: 'Interactive Inches to Ring Size Converter',
  tocItems: IRS_TOC_ITEMS,
  GuideArticle: InchesToRingSizeGuideArticle,
  faqs: IRS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


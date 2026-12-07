import type { ToolPageDetail } from '@/tools/page-detail';
import { MmToRingSizeGuideArticle } from './MmToRingSizeGuideArticle';
import { MMRS_FAQS, MMRS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert millimeter ring diameter or circumference into international size equivalents.',
  asideAriaLabel: 'Interactive mm to Ring Size Converter',
  tocItems: MMRS_TOC_ITEMS,
  GuideArticle: MmToRingSizeGuideArticle,
  faqs: MMRS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


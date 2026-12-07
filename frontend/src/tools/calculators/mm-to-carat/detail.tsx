import type { ToolPageDetail } from '@/tools/page-detail';
import { MM_TO_CARAT_FAQS, MM_TO_CARAT_TOC_ITEMS } from './content';
import { MmToCaratGuideArticle } from './MmToCaratGuideArticle';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'If you want to assess the carat weight of a diamond and therefore need to perform an mm to carat conversion, this tool helps you calculate its approximate weight from its physical dimensions and diamond shape. Millimeters describe size; carats describe mass—shape and proportions drive the estimate.',
  asideAriaLabel: 'Interactive mm to carat conversion calculator',
  tocItems: MM_TO_CARAT_TOC_ITEMS,
  GuideArticle: MmToCaratGuideArticle,
  faqs: MM_TO_CARAT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


import type { ToolPageDetail } from '@/tools/page-detail';
import { UploadTimeGuideArticle } from './UploadTimeGuideArticle';
import { UT_FAQS, UT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate how long a file upload will take from binary file size and decimal upload speed—with clear Mbps vs MB/s guidance and hours, minutes, and seconds output.',
  asideAriaLabel: 'Interactive Upload Time Calculator',
  tocItems: UT_TOC_ITEMS,
  GuideArticle: UploadTimeGuideArticle,
  faqs: UT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


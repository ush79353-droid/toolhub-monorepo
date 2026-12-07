import type { ToolPageDetail } from '@/tools/page-detail';
import { FocalLengthGuideArticle } from './FocalLengthGuideArticle';
import { FL_FAQS, FL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute thin-lens focal length and magnification from object size, image size, and distance — plus horizontal, vertical, and diagonal angle of view for your sensor.',
  asideAriaLabel: 'Interactive Focal Length Calculator',
  tocItems: FL_TOC_ITEMS,
  GuideArticle: FocalLengthGuideArticle,
  faqs: FL_FAQS,
  countryRules: null,
};

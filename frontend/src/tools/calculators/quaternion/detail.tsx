import type { ToolPageDetail } from '@/tools/page-detail';
import { QuaternionGuideArticle } from './QuaternionGuideArticle';
import { QQ_FAQS, QQ_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Add, multiply, conjugate, normalize, invert, and rotate with quaternions — including axis-angle conversion and a vector projection.',
  asideAriaLabel: 'Interactive Quaternion Calculator',
  tocItems: QQ_TOC_ITEMS,
  GuideArticle: QuaternionGuideArticle,
  faqs: QQ_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

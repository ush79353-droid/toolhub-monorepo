import type { ToolPageDetail } from '@/tools/page-detail';
import { NihStrokeScaleGuideArticle } from './NihStrokeScaleGuideArticle';
import { NIHSS_FAQS, NIHSS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score the NIH Stroke Scale across consciousness, vision, motor, sensation, and language items.',
  asideAriaLabel: 'Interactive NIH Stroke Scale calculator',
  tocItems: NIHSS_TOC_ITEMS,
  GuideArticle: NihStrokeScaleGuideArticle,
  faqs: NIHSS_FAQS,
  countryRules: null,
};

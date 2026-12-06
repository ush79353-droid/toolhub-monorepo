import type { ToolPageDetail } from '@/tools/page-detail';
import { TiradsGuideArticle } from './TiradsGuideArticle';
import { TIRADS_FAQS, TIRADS_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score thyroid nodule ultrasound features with ACR TI-RADS (2017). Educational decision support — not a diagnosis.',
  asideAriaLabel: 'Interactive TI-RADS Calculator',
  tocItems: TIRADS_TOC,
  GuideArticle: TiradsGuideArticle,
  faqs: TIRADS_FAQS,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { MaskVsNoMaskGuideArticle } from './MaskVsNoMaskGuideArticle';
import {
  MASK_VS_NO_MASK_FAQS,
  MASK_VS_NO_MASK_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Historical educational comparison of community mask scenarios and effective reproduction.',
  asideAriaLabel: 'Interactive Mask vs. No Mask calculator',
  tocItems: MASK_VS_NO_MASK_TOC_ITEMS,
  GuideArticle: MaskVsNoMaskGuideArticle,
  faqs: MASK_VS_NO_MASK_FAQS,
  countryRules: null,
};

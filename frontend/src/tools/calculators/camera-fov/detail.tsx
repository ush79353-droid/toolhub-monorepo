import type { ToolPageDetail } from '@/tools/page-detail';
import { CameraFovGuideArticle } from './CameraFovGuideArticle';
import { FOV_FAQS, FOV_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute horizontal, vertical, and diagonal angle and field of view from sensor size, focal length, and distance — or solve for distance and focal length.',
  asideAriaLabel: 'Interactive Camera Field of View Calculator',
  tocItems: FOV_TOC_ITEMS,
  GuideArticle: CameraFovGuideArticle,
  faqs: FOV_FAQS,
  countryRules: null,
};

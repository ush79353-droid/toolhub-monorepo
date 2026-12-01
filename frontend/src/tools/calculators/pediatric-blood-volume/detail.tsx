import type { ToolPageDetail } from '@/tools/page-detail';
import { PediatricBloodVolumeGuideArticle } from './PediatricBloodVolumeGuideArticle';
import {
  PEDIATRIC_BLOOD_VOLUME_FAQS,
  PEDIATRIC_BLOOD_VOLUME_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate pediatric total blood volume from weight and age-group mL/kg factors.',
  asideAriaLabel: 'Interactive Pediatric Blood Volume calculator',
  tocItems: PEDIATRIC_BLOOD_VOLUME_TOC_ITEMS,
  GuideArticle: PediatricBloodVolumeGuideArticle,
  faqs: PEDIATRIC_BLOOD_VOLUME_FAQS,
  countryRules: null,
};

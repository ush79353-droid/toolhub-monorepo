import type { ToolPageDetail } from '@/tools/page-detail';
import { PediatricBloodTransfusionVolumeGuideArticle } from './PediatricBloodTransfusionVolumeGuideArticle';
import {
  PEDIATRIC_TRANSFUSION_FAQS,
  PEDIATRIC_TRANSFUSION_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate pediatric RBC transfusion volume from weight, desired hemoglobin rise, and product hematocrit.',
  asideAriaLabel: 'Interactive Pediatric Blood Transfusion Volume calculator',
  tocItems: PEDIATRIC_TRANSFUSION_TOC_ITEMS,
  GuideArticle: PediatricBloodTransfusionVolumeGuideArticle,
  faqs: PEDIATRIC_TRANSFUSION_FAQS,
  countryRules: null,
};

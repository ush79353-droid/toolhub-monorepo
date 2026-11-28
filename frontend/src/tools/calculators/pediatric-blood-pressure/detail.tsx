import type { ToolPageDetail } from '@/tools/page-detail';
import { PediatricBloodPressureGuideArticle } from './PediatricBloodPressureGuideArticle';
import {
  PEDIATRIC_BLOOD_PRESSURE_FAQS,
  PEDIATRIC_BLOOD_PRESSURE_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate pediatric systolic and diastolic blood pressure percentiles by age, sex, and height (AAP 2017).',
  asideAriaLabel: 'Interactive Pediatric Blood Pressure calculator',
  tocItems: PEDIATRIC_BLOOD_PRESSURE_TOC_ITEMS,
  GuideArticle: PediatricBloodPressureGuideArticle,
  faqs: PEDIATRIC_BLOOD_PRESSURE_FAQS,
  countryRules: null,
};

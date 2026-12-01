import type { ToolPageDetail } from '@/tools/page-detail';
import { MaintenanceFluidsGuideArticle } from './MaintenanceFluidsGuideArticle';
import {
  MAINTENANCE_FLUIDS_FAQS,
  MAINTENANCE_FLUIDS_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate pediatric maintenance fluids with Holliday–Segar daily volume and the 4–2–1 hourly rule.',
  asideAriaLabel: 'Interactive Maintenance Fluids calculator',
  tocItems: MAINTENANCE_FLUIDS_TOC_ITEMS,
  GuideArticle: MaintenanceFluidsGuideArticle,
  faqs: MAINTENANCE_FLUIDS_FAQS,
  countryRules: null,
};

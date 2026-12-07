import type { ToolPageDetail } from '@/tools/page-detail';
import { ConcreteDrivewayCostGuideArticle } from './ConcreteDrivewayCostGuideArticle';
import {
  CONCRETE_DRIVEWAY_COST_FAQS,
  CONCRETE_DRIVEWAY_COST_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate driveway concrete, gravel, rebar, forms, and optional PKR costs.',
  asideAriaLabel: 'Interactive Concrete Driveway Cost Calculator',
  tocItems: CONCRETE_DRIVEWAY_COST_TOC,
  GuideArticle: ConcreteDrivewayCostGuideArticle,
  faqs: CONCRETE_DRIVEWAY_COST_FAQS,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { ConcreteStairsGuideArticle } from './ConcreteStairsGuideArticle';
import { CONCRETE_STAIRS_FAQS, CONCRETE_STAIRS_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate concrete stair volume from tread, rise, throat depth, and width.',
  asideAriaLabel: 'Interactive Concrete Stairs Calculator',
  tocItems: CONCRETE_STAIRS_TOC,
  GuideArticle: ConcreteStairsGuideArticle,
  faqs: CONCRETE_STAIRS_FAQS,
  countryRules: null,
};

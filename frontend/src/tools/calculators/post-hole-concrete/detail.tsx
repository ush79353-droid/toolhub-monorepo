import type { ToolPageDetail } from '@/tools/page-detail';
import { PostHoleConcreteGuideArticle } from './PostHoleConcreteGuideArticle';
import {
  POST_HOLE_CONCRETE_FAQS,
  POST_HOLE_CONCRETE_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate cuboid or cylindrical post-hole concrete volume with Omni’s 3× hole rule.',
  asideAriaLabel: 'Interactive Post Hole Concrete Calculator',
  tocItems: POST_HOLE_CONCRETE_TOC,
  GuideArticle: PostHoleConcreteGuideArticle,
  faqs: POST_HOLE_CONCRETE_FAQS,
  countryRules: null,
};

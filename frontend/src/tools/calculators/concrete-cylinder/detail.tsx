import type { ToolPageDetail } from '@/tools/page-detail';
import { ConcreteCylinderGuideArticle } from './ConcreteCylinderGuideArticle';
import { CONCRETE_CYLINDER_FAQS, CONCRETE_CYLINDER_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate cylinder concrete volume, premix bags, or site-mix cement/sand/gravel.',
  asideAriaLabel: 'Interactive Concrete Cylinder Calculator',
  tocItems: CONCRETE_CYLINDER_TOC,
  GuideArticle: ConcreteCylinderGuideArticle,
  faqs: CONCRETE_CYLINDER_FAQS,
  countryRules: null,
};

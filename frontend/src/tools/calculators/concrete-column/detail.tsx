import type { ToolPageDetail } from '@/tools/page-detail';
import { ConcreteColumnGuideArticle } from './ConcreteColumnGuideArticle';
import { CONCRETE_COLUMN_FAQS, CONCRETE_COLUMN_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate column concrete volume, premix bags, or site-mix cement/sand/gravel.',
  asideAriaLabel: 'Interactive Concrete Column Calculator',
  tocItems: CONCRETE_COLUMN_TOC,
  GuideArticle: ConcreteColumnGuideArticle,
  faqs: CONCRETE_COLUMN_FAQS,
  countryRules: null,
};

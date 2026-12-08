import type { ToolPageDetail } from '@/tools/page-detail';
import { ShannonDiversityIndexGuideArticle } from './ShannonDiversityIndexGuideArticle';
import {
  SHANNON_DIVERSITY_INDEX_FAQS,
  SHANNON_DIVERSITY_INDEX_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate Shannon diversity H′ and evenness from species abundance counts.',
  asideAriaLabel: 'Interactive Shannon Diversity Index Calculator',
  tocItems: SHANNON_DIVERSITY_INDEX_TOC,
  GuideArticle: ShannonDiversityIndexGuideArticle,
  faqs: SHANNON_DIVERSITY_INDEX_FAQS,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { DogCrateSizeGuideArticle } from './DogCrateSizeGuideArticle';
import { DOG_CRATE_SIZE_FAQS, DOG_CRATE_SIZE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find minimum dog crate height and length from body measurements plus clearance.',
  asideAriaLabel: 'Interactive Dog Crate Size Calculator',
  tocItems: DOG_CRATE_SIZE_TOC,
  GuideArticle: DogCrateSizeGuideArticle,
  faqs: DOG_CRATE_SIZE_FAQS,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { CephalexinForCatsGuideArticle } from './CephalexinForCatsGuideArticle';
import {
  CEPHALEXIN_FOR_CATS_FAQS,
  CEPHALEXIN_FOR_CATS_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational cephalexin amount by weight — veterinarian-directed only.',
  asideAriaLabel: 'Interactive Cephalexin For Cats Dosage Calculator',
  tocItems: CEPHALEXIN_FOR_CATS_TOC,
  GuideArticle: CephalexinForCatsGuideArticle,
  faqs: CEPHALEXIN_FOR_CATS_FAQS,
  countryRules: null,
};

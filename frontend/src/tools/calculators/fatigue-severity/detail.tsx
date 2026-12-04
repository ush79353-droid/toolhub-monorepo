import type { ToolPageDetail } from '@/tools/page-detail';
import { FssGuideArticle } from './FssGuideArticle';
import { FSS_FAQS, FSS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Nine FSS statements (1–7) → mean fatigue severity score (1–7). Educational screening — not a diagnosis.',
  asideAriaLabel: 'Interactive Fatigue Severity Scale Calculator',
  tocItems: FSS_TOC_ITEMS,
  GuideArticle: FssGuideArticle,
  faqs: FSS_FAQS,
  countryRules: null,
};

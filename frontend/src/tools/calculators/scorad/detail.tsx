import type { ToolPageDetail } from '@/tools/page-detail';
import { ScoradGuideArticle } from './ScoradGuideArticle';
import { SCORAD_FAQS, SCORAD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score atopic dermatitis severity with SCORAD (area, intensity, and subjective symptoms).',
  asideAriaLabel: 'Interactive SCORAD calculator',
  tocItems: SCORAD_TOC_ITEMS,
  GuideArticle: ScoradGuideArticle,
  faqs: SCORAD_FAQS,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { MlvssGuideArticle } from './MlvssGuideArticle';
import { MLVSS_FAQS, MLVSS_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate MLVSS from lab solids tests or industrial F/M loading.',
  asideAriaLabel: 'Interactive MLVSS Calculator',
  tocItems: MLVSS_TOC,
  GuideArticle: MlvssGuideArticle,
  faqs: MLVSS_FAQS,
  countryRules: null,
};

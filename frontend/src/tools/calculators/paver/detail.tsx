import type { ToolPageDetail } from '@/tools/page-detail';
import { PaverGuideArticle } from './PaverGuideArticle';
import { PAVER_FAQS, PAVER_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate paver quantity from project area and pieces per m². Educational estimate only.',
  asideAriaLabel: 'Interactive Paver Calculator',
  tocItems: PAVER_TOC,
  GuideArticle: PaverGuideArticle,
  faqs: PAVER_FAQS,
  countryRules: null,
};

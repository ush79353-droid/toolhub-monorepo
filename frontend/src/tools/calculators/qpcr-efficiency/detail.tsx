import type { ToolPageDetail } from '@/tools/page-detail';
import { QpcrEfficiencyGuideArticle } from './QpcrEfficiencyGuideArticle';
import { QPCR_FAQS, QPCR_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert qPCR standard-curve slope to amplification factor and efficiency.',
  asideAriaLabel: 'Interactive qPCR Efficiency Calculator',
  tocItems: QPCR_TOC,
  GuideArticle: QpcrEfficiencyGuideArticle,
  faqs: QPCR_FAQS,
  countryRules: null,
};

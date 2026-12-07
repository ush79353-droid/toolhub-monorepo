import type { ToolPageDetail } from '@/tools/page-detail';
import { ThdGuideArticle } from './ThdGuideArticle';
import { THD_FAQS, THD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert total harmonic distortion between percentage and distortion attenuation in dB using the 20·log₁₀ amplitude-ratio identity—with instant two-way updates.',
  asideAriaLabel: 'Interactive Total Harmonic Distortion Calculator',
  tocItems: THD_TOC_ITEMS,
  GuideArticle: ThdGuideArticle,
  faqs: THD_FAQS,
  countryRules: null,
};

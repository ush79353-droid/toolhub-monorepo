import type { ToolPageDetail } from '@/tools/page-detail';
import { CellDoublingTimeGuideArticle } from './CellDoublingTimeGuideArticle';
import { CELL_DOUBLING_TIME_FAQS, CELL_DOUBLING_TIME_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve exponential cell culture growth for N₀, Nₜ, rate, time, and doubling time.',
  asideAriaLabel: 'Interactive Cell Doubling Time Calculator',
  tocItems: CELL_DOUBLING_TIME_TOC,
  GuideArticle: CellDoublingTimeGuideArticle,
  faqs: CELL_DOUBLING_TIME_FAQS,
  countryRules: null,
};

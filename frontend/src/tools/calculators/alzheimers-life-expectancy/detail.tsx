import type { ToolPageDetail } from '@/tools/page-detail';
import { AlzheimersGuideArticle } from './AlzheimersGuideArticle';
import { ALZ_FAQS, ALZ_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Look up educational Global Deterioration Scale stage duration and life-expectancy ranges. Population-style estimates only — not an individualized prognosis.',
  asideAriaLabel: "Interactive Alzheimer's Life Expectancy Calculator",
  tocItems: ALZ_TOC_ITEMS,
  GuideArticle: AlzheimersGuideArticle,
  faqs: ALZ_FAQS,
  countryRules: null,
};

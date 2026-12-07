import type { ToolPageDetail } from '@/tools/page-detail';
import { HsiGuideArticle } from './HsiGuideArticle';
import { HSI_FAQS, HSI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Two-item Heaviness of Smoking Index (0–6) — educational nicotine-dependence screening.',
  asideAriaLabel: 'Interactive HSI Calculator — Heaviness of Smoking Index',
  tocItems: HSI_TOC_ITEMS,
  GuideArticle: HsiGuideArticle,
  faqs: HSI_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};


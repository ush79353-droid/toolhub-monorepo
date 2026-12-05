import type { ToolPageDetail } from '@/tools/page-detail';
import { ToiletPaperTariffGuideArticle } from './ToiletPaperTariffGuideArticle';
import { TPT_FAQS, TPT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate household toilet paper rolls and packs, then model how customs duties and pass-through assumptions may change pack and household costs—scenario planning, not customs advice or price forecasts.',
  asideAriaLabel: 'Interactive Toilet Paper Tariff Calculator',
  tocItems: TPT_TOC_ITEMS,
  GuideArticle: ToiletPaperTariffGuideArticle,
  faqs: TPT_FAQS,
  countryRules: null,
};

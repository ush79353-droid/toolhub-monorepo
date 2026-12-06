import type { ToolPageDetail } from '@/tools/page-detail';
import { Gad7GuideArticle } from './Gad7GuideArticle';
import { GAD7_FAQS, GAD7_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score the seven-item GAD-7 anxiety screener (0–21) with Spitzer et al. severity bands and the commonly cited ≥10 screening threshold. Educational mental-health screening — not a diagnosis.',
  asideAriaLabel: 'Interactive GAD-7 anxiety screening calculator',
  tocItems: GAD7_TOC_ITEMS,
  GuideArticle: Gad7GuideArticle,
  faqs: GAD7_FAQS,
  countryRules: null,
};
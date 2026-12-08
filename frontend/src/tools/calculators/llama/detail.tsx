import type { ToolPageDetail } from '@/tools/page-detail';
import { LlamaGuideArticle } from './LlamaGuideArticle';
import { LLAMA_FAQS, LLAMA_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate llama cria due date from mating using a 342-day gestation.',
  asideAriaLabel: 'Interactive Llama Calculator',
  tocItems: LLAMA_TOC,
  GuideArticle: LlamaGuideArticle,
  faqs: LLAMA_FAQS,
  countryRules: null,
};

import type { ToolPageDetail } from '@/tools/page-detail';
import { buildVaccineQueueDetail } from '../vaccine-queue-archive/createRegionModule';
import { VaccineQueueAustraliaGuideArticle } from './GuideArticle';

export const toolPageDetail: ToolPageDetail = buildVaccineQueueDetail(
  'australia',
  VaccineQueueAustraliaGuideArticle,
);

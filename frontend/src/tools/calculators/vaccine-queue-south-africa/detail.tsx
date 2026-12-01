import type { ToolPageDetail } from '@/tools/page-detail';
import { buildVaccineQueueDetail } from '../vaccine-queue-archive/createRegionModule';
import { VaccineQueueSouthAfricaGuideArticle } from './GuideArticle';

export const toolPageDetail: ToolPageDetail = buildVaccineQueueDetail(
  'south_africa',
  VaccineQueueSouthAfricaGuideArticle,
);

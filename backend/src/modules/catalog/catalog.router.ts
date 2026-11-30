import { Router } from 'express';
import { sendSuccess } from '../../utils/response';
import { postPublicToolFeedback } from '../feedback/feedback.controller';
import {
  getPublicCategoryBySlug,
  getPublicToolBySlug,
  listFeaturedTools,
  listPublicCategories,
  listPublicTools,
  suggestPublicTools,
} from './catalog.service';
import { getPublicSitemap } from './sitemap-data';

export const catalogRouter = Router();

/** Public Yes/No feedback for a tool page (`Did we solve your problem today?`). */
catalogRouter.post('/tools/:slug/feedback', postPublicToolFeedback);


catalogRouter.get('/sitemap', async (_req, res, next) => {
  try {
    sendSuccess(res, await getPublicSitemap());
  } catch (error) {
    next(error);
  }
});

catalogRouter.get('/categories', async (_req, res, next) => {
  try {
    sendSuccess(res, await listPublicCategories());
  } catch (error) {
    next(error);
  }
});

catalogRouter.get('/categories/:slug', async (req, res, next) => {
  try {
    sendSuccess(res, await getPublicCategoryBySlug(req.params.slug));
  } catch (error) {
    next(error);
  }
});

catalogRouter.get('/featured', async (_req, res, next) => {
  try {
    sendSuccess(res, await listFeaturedTools());
  } catch (error) {
    next(error);
  }
});

catalogRouter.get('/tools/suggest', async (req, res, next) => {
  try {
    sendSuccess(res, await suggestPublicTools(req.query.q));
  } catch (error) {
    next(error);
  }
});

catalogRouter.get('/tools', async (req, res, next) => {
  try {
    sendSuccess(res, await listPublicTools(req.query));
  } catch (error) {
    next(error);
  }
});

catalogRouter.get('/tools/:slug', async (req, res, next) => {
  try {
    sendSuccess(res, await getPublicToolBySlug(req.params.slug));
  } catch (error) {
    next(error);
  }
});

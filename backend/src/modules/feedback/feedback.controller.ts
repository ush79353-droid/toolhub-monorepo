import type { NextFunction, Request, Response } from 'express';
import { sendSuccess } from '../../utils/response';
import {
  listFeedbackQuerySchema,
  listToolFeedback,
  submitFeedbackBodySchema,
  submitToolFeedback,
} from './feedback.service';

export async function postPublicToolFeedback(req: Request, res: Response, next: NextFunction) {
  try {
    const body = submitFeedbackBodySchema.parse(req.body);
    sendSuccess(res, await submitToolFeedback(req.params.slug, body));
  } catch (error) {
    next(error);
  }
}

export async function getAdminToolFeedbackList(req: Request, res: Response, next: NextFunction) {
  try {
    sendSuccess(res, await listToolFeedback(listFeedbackQuerySchema.parse(req.query)));
  } catch (error) {
    next(error);
  }
}

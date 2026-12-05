import type { NextFunction, Request, Response } from 'express';
import { sendSuccess } from '../../utils/response';
import {
  listContactMessages,
  listContactQuerySchema,
  setContactStatus,
  statusSchema,
  submitContactMessage,
  submitContactSchema,
} from './contact.service';

export async function postPublicContact(req: Request, res: Response, next: NextFunction) {
  try {
    const body = submitContactSchema.parse(req.body);
    sendSuccess(res, await submitContactMessage(body), 201);
  } catch (error) {
    next(error);
  }
}

export async function getAdminContacts(req: Request, res: Response, next: NextFunction) {
  try {
    sendSuccess(res, await listContactMessages(listContactQuerySchema.parse(req.query)));
  } catch (error) {
    next(error);
  }
}

export async function patchAdminContact(req: Request, res: Response, next: NextFunction) {
  try {
    const body = statusSchema.parse(req.body);
    sendSuccess(res, await setContactStatus(req.params.id, body.status));
  } catch (error) {
    next(error);
  }
}

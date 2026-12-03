import { z } from 'zod';
import { env } from '../../config/env';
import { AppError } from '../../middleware/error.middleware';
import { emailService } from '../../services/email.service';
import { logger } from '../../utils/logger';
import { contactSubjectLabel } from './contact-mail';
import { CONTACT_SUBJECTS, ContactMessage, type ContactStatus } from './contact.model';
import { verifyTurnstileToken } from './turnstile';

export const submitContactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  subject: z.enum(CONTACT_SUBJECTS),
  message: z.string().trim().min(10).max(5000),
  captchaToken: z.string().trim().min(1).max(2048),
});

export const listContactQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
  search: z.string().trim().max(120).optional(),
  status: z.enum(['new', 'read', 'all']).default('all'),
});

const statusSchema = z.object({
  status: z.enum(['new', 'read']),
});

function siteUrl(): string {
  return (env.PUBLIC_SITE_URL || env.SITE_URL || env.CORS_ORIGIN.split(',')[0] || '').trim();
}

export async function submitContactMessage(input: z.infer<typeof submitContactSchema>) {
  await verifyTurnstileToken(input.captchaToken);
  const saved = await ContactMessage.create({
    name: input.name,
    email: input.email.toLowerCase(),
    subject: input.subject,
    message: input.message,
    status: 'new',
    emailSent: false,
  });

  let emailSent = false;
  try {
    emailSent = await emailService.sendContactThankYou({
      to: saved.email,
      name: saved.name,
      subject: saved.subject,
      siteUrl: siteUrl(),
    });
  } catch (error) {
    logger.error('[Contact] Thank-you email failed after the message was saved', error);
  }
  if (emailSent) {
    try {
      saved.emailSent = true;
      await saved.save();
    } catch (error) {
      logger.error('[Contact] Saved the message, but could not record that the thank-you was sent', error);
    }
  }

  return {
    id: saved.id,
    emailSent,
  };
}

export async function listContactMessages(query: z.infer<typeof listContactQuerySchema>) {
  const filter: Record<string, unknown> = {};
  if (query.status !== 'all') filter.status = query.status;
  if (query.search) {
    const pattern = query.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = [
      { name: { $regex: pattern, $options: 'i' } },
      { email: { $regex: pattern, $options: 'i' } },
      { message: { $regex: pattern, $options: 'i' } },
    ];
  }
  const skip = (query.page - 1) * query.limit;
  const [rows, total, unread] = await Promise.all([
    ContactMessage.find(filter).sort({ createdAt: -1 }).skip(skip).limit(query.limit),
    ContactMessage.countDocuments(filter),
    ContactMessage.countDocuments({ status: 'new' }),
  ]);
  return {
    items: rows.map((row) => ({
      id: row.id,
      name: row.name,
      email: row.email,
      subject: row.subject,
      subjectLabel: contactSubjectLabel(row.subject),
      message: row.message,
      status: row.status,
      emailSent: row.emailSent,
      createdAt: row.createdAt.toISOString(),
    })),
    page: query.page,
    limit: query.limit,
    total,
    totalPages: Math.max(1, Math.ceil(total / query.limit)),
    unread,
  };
}

export async function setContactStatus(id: string, status: ContactStatus) {
  if (!/^[a-f\d]{24}$/i.test(id)) {
    throw new AppError('Contact message was not found.', 404, 'NOT_FOUND');
  }
  const row = await ContactMessage.findByIdAndUpdate(id, { status }, { new: true });
  if (!row) throw new AppError('Contact message was not found.', 404, 'NOT_FOUND');
  return { id: row.id, status: row.status };
}

export { statusSchema };

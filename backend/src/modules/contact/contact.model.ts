import mongoose, { Schema, type Document, type Model } from 'mongoose';

export const CONTACT_SUBJECTS = ['general', 'mistake', 'suggestion', 'business'] as const;
export type ContactSubject = (typeof CONTACT_SUBJECTS)[number];
export type ContactStatus = 'new' | 'read';

export interface IContactMessage extends Document {
  name: string;
  email: string;
  subject: ContactSubject;
  message: string;
  status: ContactStatus;
  emailSent: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const contactSchema = new Schema<IContactMessage>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
    subject: { type: String, enum: CONTACT_SUBJECTS, required: true },
    message: { type: String, required: true, trim: true, maxlength: 5000 },
    status: { type: String, enum: ['new', 'read'], default: 'new', index: true },
    emailSent: { type: Boolean, default: false },
  },
  { timestamps: true }
);

contactSchema.index({ createdAt: -1 });

export const ContactMessage: Model<IContactMessage> =
  mongoose.models.ContactMessage || mongoose.model<IContactMessage>('ContactMessage', contactSchema);

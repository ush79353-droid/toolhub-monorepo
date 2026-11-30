import mongoose, { Schema, type Document, type Model, type Types } from 'mongoose';

export type FeedbackVoteValue = 'yes' | 'no';

/** One vote per (tool, clientKey). Counters live on ToolFeedbackStat. */
export interface IToolFeedbackVote extends Document {
  tool: Types.ObjectId;
  slug: string;
  clientKey: string;
  vote: FeedbackVoteValue;
  createdAt: Date;
  updatedAt: Date;
}

export interface IToolFeedbackStat extends Document {
  tool: Types.ObjectId;
  slug: string;
  name: string;
  yesCount: number;
  noCount: number;
  updatedAt: Date;
  createdAt: Date;
}

const voteSchema = new Schema<IToolFeedbackVote>(
  {
    tool: { type: Schema.Types.ObjectId, ref: 'Tool', required: true, index: true },
    slug: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
    clientKey: { type: String, required: true, trim: true, maxlength: 64 },
    vote: { type: String, enum: ['yes', 'no'], required: true },
  },
  { timestamps: true }
);

voteSchema.index({ tool: 1, clientKey: 1 }, { unique: true });

const statSchema = new Schema<IToolFeedbackStat>(
  {
    tool: { type: Schema.Types.ObjectId, ref: 'Tool', required: true, unique: true },
    slug: { type: String, required: true, trim: true, lowercase: true, maxlength: 200, index: true },
    name: { type: String, required: true, trim: true, maxlength: 160 },
    yesCount: { type: Number, default: 0, min: 0 },
    noCount: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

statSchema.index({ yesCount: -1 });
statSchema.index({ noCount: -1 });
statSchema.index({ name: 1 });

export const ToolFeedbackVote: Model<IToolFeedbackVote> =
  mongoose.models.ToolFeedbackVote ||
  mongoose.model<IToolFeedbackVote>('ToolFeedbackVote', voteSchema);

export const ToolFeedbackStat: Model<IToolFeedbackStat> =
  mongoose.models.ToolFeedbackStat ||
  mongoose.model<IToolFeedbackStat>('ToolFeedbackStat', statSchema);

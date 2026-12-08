/**
 * Volunteer Engagement Profile Calculator — questionnaire state.
 */

import type {
  ActivityId,
  ChannelId,
  DurationId,
  InterestId,
  ProfileId,
  WeeklyHoursId,
} from './config';
import { DISCLAIMER, MODEL_NOTE } from './config';

export type {
  ActivityId,
  ChannelId,
  DurationId,
  InterestId,
  ProfileId,
  WeeklyHoursId,
};
export { DISCLAIMER, MODEL_NOTE };

export interface VolunteerEngagementInput {
  volunteeringDuration: DurationId | '';
  participationActivities: ActivityId[];
  weeklyHours: WeeklyHoursId | '';
  communicationChannels: ChannelId[];
  actionInterests: InterestId[];
  otherActionInterest: string;
}

export interface CategoryBreakdown {
  experience: number;
  activities: number;
  weeklyHours: number;
  communication: number;
  interests: number;
}

export interface VolunteerEngagementResult {
  score: number;
  profileId: ProfileId;
  profileTitle: string;
  profileDescription: string;
  categories: CategoryBreakdown;
  activityCount: number;
  channelCount: number;
  interestCount: number;
  durationLabel: string;
  weeklyHoursLabel: string;
  summaryText: string;
  breakdownText: string;
  explanation: string;
}

export interface VolunteerEngagementFieldErrors {
  form?: string;
  volunteeringDuration?: string;
  participationActivities?: string;
  weeklyHours?: string;
  communicationChannels?: string;
  actionInterests?: string;
  otherActionInterest?: string;
}

export function createDefaultInput(): VolunteerEngagementInput {
  return createBlankInput();
}

export function createEmptyInput(): VolunteerEngagementInput {
  return createBlankInput();
}

export function createBlankInput(): VolunteerEngagementInput {
  return {
    volunteeringDuration: '',
    participationActivities: [],
    weeklyHours: '',
    communicationChannels: [],
    actionInterests: [],
    otherActionInterest: '',
  };
}

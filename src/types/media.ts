export type ExteriorVideoId =
  | "exterior-day"
  | "exterior-night"
  | "exterior-first-person";

export type AnalyticsEvent =
  | "hero_view_experience"
  | "exterior_day_selected"
  | "exterior_night_selected"
  | "exterior_first_person_selected"
  | "exterior_video_play"
  | "interior_video_play"
  | "whatsapp_contact"
  | "email_project_plans";

export interface VideoExperience {
  id: ExteriorVideoId;
  label: string;
  title: string;
  description: string;
  src: string;
  poster: string;
  analyticsEvent:
    | "exterior_day_selected"
    | "exterior_night_selected"
    | "exterior_first_person_selected";
}

import type { VideoExperience } from "@/types/media";

export const heroVideo = {
  src: "/media/vr/hero-loop.mp4",
  poster: "/media/vr/posters/hero.jpg",
} as const;

export const exteriorVideos = [
  {
    id: "exterior-day",
    label: "العرض النهاري",
    title: "المشروع في ضوء النهار",
    description:
      "مشاهدة المباني والواجهات والمداخل والمساحات الخضراء والمرافق في ضوء النهار.",
    src: "/media/vr/exterior-day.mp4",
    poster: "/media/vr/posters/exterior-day.jpg",
    analyticsEvent: "exterior_day_selected",
  },
  {
    id: "exterior-night",
    label: "العرض الليلي",
    title: "المشروع في الإضاءة الليلية",
    description:
      "معاينة إضاءة المشروع والواجهات والمداخل والمساحات الخارجية في الليل.",
    src: "/media/vr/exterior-night.mp4",
    poster: "/media/vr/posters/exterior-night.jpg",
    analyticsEvent: "exterior_night_selected",
  },
  {
    id: "exterior-first-person",
    label: "التجول داخل المشروع",
    title: "المشروع من مستوى الشخص",
    description:
      "التجول داخل المشروع من منظور الشخص، وفهم المسافات والحركة بين المباني والمرافق.",
    src: "/media/vr/exterior-first-person.mp4",
    poster: "/media/vr/posters/exterior-first-person.jpg",
    analyticsEvent: "exterior_first_person_selected",
  },
] as const satisfies readonly VideoExperience[];

export const interiorVideo = {
  src: "/media/vr/interior-interactive.mp4",
  poster: "/media/vr/posters/interior-interactive.jpg",
  title: "تجربة التصميم الداخلي والخامات والتشطيبات",
} as const;

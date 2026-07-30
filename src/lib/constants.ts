export const SITE_NAME = "AURA";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const SITE_DESCRIPTION =
  "نحوّل المخططات والتصميمات الهندسية إلى تجارب ثلاثية الأبعاد تفاعلية، تساعد العملاء والمستثمرين على استكشاف المشروعات والتصميمات الداخلية قبل التنفيذ.";

export const CONTACT_EMAIL = "aura.management.eg@gmail.com";
export const CONTACT_PHONE = "+201029240066";
export const CONTACT_PHONE_DISPLAY = "+20 102 924 0066";

const whatsappMessage =
  "مرحبًا، أرغب في مناقشة تحويل أحد مشروعاتنا إلى تجربة ثلاثية الأبعاد تفاعلية.";
const emailSubject = "مناقشة تجربة تفاعلية لمشروع معماري";

export const WHATSAPP_URL = `https://wa.me/201029240066?text=${encodeURIComponent(
  whatsappMessage,
)}`;
export const EMAIL_URL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  emailSubject,
)}`;

export const AURA_MAIN_SITE_URL =
  process.env.NEXT_PUBLIC_AURA_MAIN_SITE_URL?.replace(/\/$/, "") || null;

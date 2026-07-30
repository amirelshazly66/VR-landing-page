import type { Metadata, Viewport } from "next";
import { Noto_Sans_Arabic } from "next/font/google";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/constants";
import "./globals.css";

const notoSansArabic = Noto_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "AURA | تجارب ثلاثية الأبعاد للمشروعات قبل التنفيذ",
  description: SITE_DESCRIPTION,
  keywords: [
    "تجارب ثلاثية الأبعاد",
    "تصميم معماري تفاعلي",
    "تصميم داخلي تفاعلي",
    "التجول داخل المشروع",
    "عرض المشروعات العقارية",
    "الواقع الافتراضي للمشروعات",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/brand/aura-icon.png",
    shortcut: "/brand/aura-icon.png",
    apple: "/brand/aura-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    url: "/",
    siteName: SITE_NAME,
    title: "AURA | اجعل العميل يدخل المشروع قبل أن يُبنى",
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og.png",
        width: 1730,
        height: 909,
        alt: "AURA — اجعل العميل يدخل المشروع قبل أن يُبنى",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AURA | تجارب ثلاثية الأبعاد للمشروعات قبل التنفيذ",
    description: SITE_DESCRIPTION,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08182C",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  url: SITE_URL,
  logo: new URL("/brand/aura-logo.png", SITE_URL).toString(),
  description: SITE_DESCRIPTION,
  email: CONTACT_EMAIL,
  telephone: CONTACT_PHONE,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: CONTACT_PHONE,
    email: CONTACT_EMAIL,
    contactType: "customer service",
    availableLanguage: "Arabic",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={notoSansArabic.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}

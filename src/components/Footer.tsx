import Image from "next/image";
import { siteContent } from "@/content/siteContent";
import {
  AURA_MAIN_SITE_URL,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
} from "@/lib/constants";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-main">
        <div className="footer-brand">
          <a href="#top" aria-label="العودة إلى بداية الصفحة">
            <Image
              src="/brand/aura-logo.png"
              alt="شعار AURA"
              width={146}
              height={41}
            />
          </a>
          <p>{siteContent.footer.descriptor}</p>
        </div>

        <dl className="footer-contact">
          <div>
            <dt>{siteContent.footer.emailLabel}</dt>
            <dd>
              <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr">
                {CONTACT_EMAIL}
              </a>
            </dd>
          </div>
          <div>
            <dt>{siteContent.footer.phoneLabel}</dt>
            <dd>
              <a href={`tel:${CONTACT_PHONE}`} dir="ltr">
                {CONTACT_PHONE_DISPLAY}
              </a>
            </dd>
          </div>
        </dl>
      </div>

      <div className="page-shell footer-bottom">
        <p>
          © {new Date().getFullYear()} AURA — {siteContent.footer.copyright}
        </p>
        {AURA_MAIN_SITE_URL ? (
          <a href={AURA_MAIN_SITE_URL}>الموقع الرئيسي لـ AURA</a>
        ) : null}
      </div>
    </footer>
  );
}

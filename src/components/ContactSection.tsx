"use client";

import { siteContent } from "@/content/siteContent";
import { trackEvent } from "@/lib/analytics";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
  EMAIL_URL,
  WHATSAPP_URL,
} from "@/lib/constants";

export function ContactSection() {
  const content = siteContent.contact;

  return (
    <section
      className="contact-section"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="contact-background" aria-hidden="true" />
      <div className="contact-overlay" aria-hidden="true" />
      <div className="page-shell contact-content">
        <p className="eyebrow eyebrow-on-dark">{content.label}</p>
        <h2 id="contact-heading">{content.heading}</h2>
        <p>{content.description}</p>

        <div className="contact-actions">
          <a
            className="button button-primary"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_contact")}
          >
            {content.primaryButton}
            <span className="button-arrow" aria-hidden="true">
              ←
            </span>
          </a>
          <a
            className="button button-secondary-on-dark"
            href={EMAIL_URL}
            onClick={() => trackEvent("email_project_plans")}
          >
            {content.secondaryButton}
          </a>
        </div>

        <address className="contact-details">
          <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr">
            {CONTACT_EMAIL}
          </a>
          <span aria-hidden="true" />
          <a href={`tel:${CONTACT_PHONE}`} dir="ltr">
            {CONTACT_PHONE_DISPLAY}
          </a>
        </address>
      </div>
    </section>
  );
}

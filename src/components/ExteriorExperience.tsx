import { siteContent } from "@/content/siteContent";
import { VideoExperienceTabs } from "./VideoExperienceTabs";

export function ExteriorExperience() {
  const content = siteContent.exterior;

  return (
    <section
      className="exterior-section dark-section"
      id="exterior-experience"
      aria-labelledby="exterior-heading"
    >
      <div className="blueprint-decoration" aria-hidden="true" />
      <div className="page-shell section-layer">
        <div className="section-heading section-heading-split">
          <div>
            <p className="eyebrow eyebrow-on-dark">{content.label}</p>
            <h2 id="exterior-heading">{content.heading}</h2>
          </div>
          <p>{content.description}</p>
        </div>

        <VideoExperienceTabs />

        <div className="benefit-statement">
          <span className="benefit-mark" aria-hidden="true">
            +
          </span>
          <p>{content.benefit}</p>
        </div>
      </div>
    </section>
  );
}

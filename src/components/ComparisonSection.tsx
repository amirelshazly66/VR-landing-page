import { siteContent } from "@/content/siteContent";

export function ComparisonSection() {
  const content = siteContent.comparison;

  return (
    <section
      className="comparison-section light-section"
      id="comparison"
      aria-labelledby="comparison-heading"
    >
      <div className="page-shell">
        <div className="section-heading section-heading-centered">
          <p className="eyebrow">{content.label}</p>
          <h2 id="comparison-heading">{content.heading}</h2>
          <p>{content.intro}</p>
        </div>

        <div className="comparison-layout">
          <article className="comparison-side comparison-traditional">
            <span className="comparison-number" aria-hidden="true">
              ٠١
            </span>
            <h3>{content.traditional.title}</h3>
            <p>{content.traditional.text}</p>
          </article>

          <div className="comparison-connector" aria-hidden="true">
            <span />
          </div>

          <article className="comparison-side comparison-aura">
            <span className="comparison-number" aria-hidden="true">
              ٠٢
            </span>
            <h3>{content.aura.title}</h3>
            <p>{content.aura.text}</p>
          </article>
        </div>

        <p className="comparison-conclusion">{content.conclusion}</p>
      </div>
    </section>
  );
}

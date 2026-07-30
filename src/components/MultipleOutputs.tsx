import { siteContent } from "@/content/siteContent";

export function MultipleOutputs() {
  const content = siteContent.outputs;

  return (
    <section
      className="outputs-section dark-section"
      id="multiple-outputs"
      aria-labelledby="outputs-heading"
    >
      <div className="page-shell">
        <div className="outputs-heading">
          <p className="eyebrow eyebrow-on-dark">{content.label}</p>
          <h2 id="outputs-heading">{content.heading}</h2>
          <p>{content.description}</p>
        </div>

        <ul className="outputs-line">
          {content.items.map((item, index) => (
            <li key={item}>
              <span aria-hidden="true">
                {["٠١", "٠٢", "٠٣", "٠٤", "٠٥", "٠٦"][index]}
              </span>
              <p>{item}</p>
            </li>
          ))}
        </ul>

        <div className="outputs-statement">
          <p>{content.statement}</p>
          <small>{content.note}</small>
        </div>
      </div>
    </section>
  );
}

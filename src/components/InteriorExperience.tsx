import { siteContent } from "@/content/siteContent";
import { interiorVideo } from "@/content/videos";
import { VideoPlayer } from "./VideoPlayer";

export function InteriorExperience() {
  const content = siteContent.interior;
  const descriptionId = "interior-video-description";
  const arabicNumbers = ["٠١", "٠٢", "٠٣", "٠٤"] as const;

  return (
    <section
      className="interior-section light-section"
      id="interior-experience"
      aria-labelledby="interior-heading"
    >
      <div className="page-shell">
        <div className="section-heading section-heading-split">
          <div>
            <p className="eyebrow">{content.label}</p>
            <h2 id="interior-heading">{content.heading}</h2>
          </div>
          <p>{content.description}</p>
        </div>

        <VideoPlayer
          className="interior-video"
          src={interiorVideo.src}
          poster={interiorVideo.poster}
          title={interiorVideo.title}
          descriptionId={descriptionId}
          playEvent="interior_video_play"
        />
        <p className="visually-hidden" id={descriptionId}>
          تجربة تتيح التجول داخل التصميم الداخلي ومقارنة الخامات والألوان
          والتشطيبات في المساحة نفسها.
        </p>

        <ul className="interior-points" aria-label="ما تتيحه تجربة التصميم الداخلي">
          {content.points.map((point, index) => (
            <li key={point}>
              <span aria-hidden="true">{arabicNumbers[index]}</span>
              <p>{point}</p>
            </li>
          ))}
        </ul>

        <div className="interior-decision">
          <article>
            <p className="detail-label">{content.problemLabel}</p>
            <p>{content.problem}</p>
          </article>
          <article className="decision-benefit">
            <p className="detail-label">{content.benefitLabel}</p>
            <p>{content.benefit}</p>
          </article>
        </div>

        <ul className="value-list" aria-label="قيمة إضافية للمشروع">
          {content.additionalValues.map((value) => (
            <li key={value}>
              <span aria-hidden="true">✓</span>
              {value}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

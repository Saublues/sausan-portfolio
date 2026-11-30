import Image from "next/image";
import { CaseVideoPreview } from "./CaseVideoPreview";
import type { Project, ProjectSlide } from "@/types/project";

interface CaseGalleryProps {
  project: Project;
  slides: readonly ProjectSlide[];
  mobileSlides?: readonly ProjectSlide[];
  context: readonly string[];
}

export function CaseGallery({
  project,
  slides,
  mobileSlides,
  context,
}: CaseGalleryProps) {
  const firstSlide = slides[0];
  const extraSlides = project.previewVideo ? [] : slides.slice(1);

  return (
    <section aria-label="Project showcase and overview" className="case-gallery">
      <div className="case-showcase-split">
        <figure className="case-figure">
          {project.previewVideo ? (
            <CaseVideoPreview
              videoSrc={project.previewVideo}
              posterSrc={project.cover.src}
              alt={project.cover.alt}
            />
          ) : firstSlide ? (
            <>
              <div
                className="case-figure-frame"
                style={{ viewTransitionName: "active-project-media" }}
              >
                <Image
                  src={firstSlide.src}
                  alt={firstSlide.alt}
                  width={firstSlide.width}
                  height={firstSlide.height}
                  sizes="(max-width: 1023px) 94vw, 740px"
                  loading="eager"
                  fetchPriority="high"
                  className="case-figure-img"
                />
              </div>
              <figcaption
                className="t-meta"
                style={{ color: "var(--ink-muted)" }}
              >
                {firstSlide.title}: {firstSlide.caption}
              </figcaption>
            </>
          ) : null}
        </figure>

        <div className="case-overview-col">
          <h2 className="t-section-heading">Overview</h2>
          {context.map((paragraph) => (
            <p key={paragraph} className="t-body">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {extraSlides.length > 0 && (
        <div className="case-extra-gallery">
          {extraSlides.map((slide) => (
            <figure key={slide.src} className="case-figure scroll-reveal">
              <div className="case-figure-frame">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  width={slide.width}
                  height={slide.height}
                  sizes="(max-width: 767px) 94vw, 740px"
                  loading="lazy"
                  className="case-figure-img"
                />
              </div>
              <figcaption
                className="t-meta"
                style={{ color: "var(--ink-muted)" }}
              >
                {slide.title}: {slide.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {!project.previewVideo && mobileSlides && mobileSlides.length > 0 && (
        <div className="case-mobile-strip">
          {mobileSlides.map((slide) => (
            <figure key={slide.src} className="case-figure scroll-reveal">
              <div className="case-figure-frame">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  width={slide.width}
                  height={slide.height}
                  sizes="(max-width: 767px) 46vw, 240px"
                  loading="lazy"
                  className="case-figure-img"
                />
              </div>
              <figcaption
                className="t-meta"
                style={{ color: "var(--ink-muted)" }}
              >
                {slide.title}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}

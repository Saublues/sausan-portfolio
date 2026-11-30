import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseContext } from "@/components/case-study/CaseContext";
import { CaseFocusTarget } from "@/components/case-study/CaseFocusTarget";
import { CaseGallery } from "@/components/case-study/CaseGallery";
import { CaseHeader } from "@/components/case-study/CaseHeader";
import { CaseNextLink } from "@/components/case-study/CaseNextLink";
import { CaseOutcomes } from "@/components/case-study/CaseOutcomes";
import { SiteFooter } from "@/components/layout/SiteFooter";
import {
  ALL_PROJECTS,
  getNextProject,
  getProjectBySlug,
} from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ALL_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const nextProject = getNextProject(project.slug);

  return (
    <>
      <CaseFocusTarget />
      <main id="main-content" className="case-main">
        <article className="case-shell">
          <CaseHeader project={project} />
          <CaseGallery
            project={project}
            slides={project.slides}
            mobileSlides={project.mobileSlides}
            context={project.context}
          />
          <CaseContext approach={project.approach} />
          <CaseOutcomes
            coreInsight={project.coreInsight}
            outcomes={project.outcomes}
            stack={project.stack}
          />
          <CaseNextLink nextProject={nextProject} />
        </article>
      </main>
      <SiteFooter />
    </>
  );
}

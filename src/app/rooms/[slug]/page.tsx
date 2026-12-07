import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAdjacentProjects,
  getProjectBySlug,
  shelterProjects,
} from "@/content/projects";
import { siteConfig } from "@/content/site";
import { ProjectCaseStudy } from "@/components/projects/ProjectCaseStudy";
import { Footer } from "@/components/sections/Footer";

export function generateStaticParams() {
  return shelterProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: `Room Not Found | ${siteConfig.siteName}`,
    };
  }

  const title = `${project.roomName}: ${project.title} | ${siteConfig.siteName}`;
  const description = `${project.category} — ${project.overview}`;
  const url = `${siteConfig.siteUrl}/rooms/${project.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.siteName,
      type: "article",
    },
  };
}

export default async function ShelterRoomPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(project.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.roomName} — ${project.title}`,
    description: project.overview,
    dateCreated: project.year,
    genre: project.category,
    creator: {
      "@type": "Person",
      name: siteConfig.designer.name,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main-content">
        <ProjectCaseStudy
          project={project}
          prevProject={prev}
          nextProject={next}
        />
      </main>
      <Footer />
    </>
  );
}

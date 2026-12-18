import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { projectMetadata } from "@/data/seo";
import { contact } from "@/data/profile";
import { Header } from "@/components/controls";
import { Preview, Status, Tags } from "@/components/shared";
import type { Project } from "@/types/portfolio";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
function find(slug: string): Project {
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  return projectMetadata(find((await params).slug));
}
export default async function CaseStudy({ params }: Props) {
  const p = find((await params).slug);
  const next =
    projects[
      (projects.findIndex((x) => x.slug === p.slug) + 1) % projects.length
    ];
  const groups: [string, string[] | undefined][] = [
    [
      p.completedDesign ? "Implemented" : "My Role & Contributions",
      p.bullets.map((b) => b.text),
    ],
    ["Technical Highlights", p.technicalHighlights],
    ["Application Capabilities", p.capabilities],
    ["Recruitment Workflow", p.workflow],
    ["Website Sections", p.sections],
    ["Completed Design Work", p.completedDesign],
    ["Planned Features", p.plannedFeatures],
    ["Verified Outcomes", p.outcomes],
  ];
  return (
    <>
      <Header detail />
      <main className="study">
        <Status project={p} />
        <p className="eyebrow my-4">
          {p.subtitle} · {p.company || p.role}
        </p>
        <h1>
          {p.title}
          <span className="accent">.</span>
        </h1>
        <p className="lead my-6">{p.shortDescription}</p>
        <div className="mini">
          <Preview project={p} />
        </div>
        <section className="grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <h2>Project Overview</h2>
            <p>{p.description}</p>
            {groups.map(([title, items]) =>
              items?.length ? (
                <div key={title}>
                  <h2>{title}</h2>
                  <ul>
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : null,
            )}
          </div>
          <aside className="panel lg:sticky lg:top-28">
            <h3>Technology Stack</h3>
            <Tags items={p.stack} />
            {p.plannedStack && (
              <>
                <h3>Designed or Planned</h3>
                <Tags items={p.plannedStack} />
              </>
            )}
            {p.liveUrl && (
              <a href={p.liveUrl} className="btn">
                Live Website ↗
              </a>
            )}
          </aside>
        </section>
        <footer className="row flex-wrap justify-between border-t py-8">
          <a href={"/projects/" + next.slug} className="accent">
            Next Project · {next.title} →
          </a>
          <a href={contact.primary.href}>{contact.primary.label}</a>
        </footer>
      </main>
    </>
  );
}

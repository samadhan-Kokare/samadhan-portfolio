import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  MapPin,
  ChevronDown,
  GraduationCap,
  Mail,
  Download,
  ArrowUp,
  Phone,
  CodeXml,
  Braces,
  Terminal,
  Palette,
  Network,
  Database,
  FileCode,
} from "lucide-react";
import { person } from "@/data/seo";
import {
  profile,
  hero,
  heroStats,
  about,
  education,
  contact,
  resume,
} from "@/data/profile";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { Header, CopyEmail } from "@/components/controls";
import { HeroPreview } from "@/components/previews";
import { ProjectCard, Tags, Socials } from "@/components/shared";

function Heading({ label, title }: { label: string; title: string }) {
  return (
    <>
      <div className="eyebrow">{label}</div>
      <h2>{title}</h2>
    </>
  );
}
function Skills({ start, end }: { start: number; end?: number }) {
  return (
    <div className="grid md:grid-cols-3 gap-4">
      {skillGroups.slice(start, end).map((g) => (
        <article className="panel" key={g.id}>
          <h3>{g.label}</h3>
          <Tags items={g.skills} />
        </article>
      ))}
    </div>
  );
}
const techIcons = [
  FileCode,
  Terminal,
  CodeXml,
  Braces,
  Palette,
  Network,
  Database,
];
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main id="home">
        <section className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <span className="location">
              <b className="accent">●</b> {profile.location}
            </span>
            <div>
              <h1>
                {profile.name}
                <span className="accent">.</span>
              </h1>
              <p className="role">{hero.title}</p>
            </div>
            <p className="lead hidden sm:block">{hero.description}</p>
            <p className="sm:hidden">{hero.mobileDescription}</p>
            <div className="row">
              <a className="btn" href={hero.primary.href}>
                {hero.primary.label}
                <ArrowDownRight />
              </a>
              <a className="btn secondary" href={hero.secondary.href}>
                {hero.secondary.label}
                <ArrowUpRight />
              </a>
            </div>
            <div className="hidden sm:block">
              <Socials />
            </div>
          </div>
          <figure className="lg:col-span-7 min-w-0">
            <HeroPreview />
            <figcaption className="mx-auto max-w-[540px]">
              Concept preview · Sample data
            </figcaption>
          </figure>
        </section>
        <div className="stats">
          {heroStats.map((s) => (
            <div key={s.id}>
              <strong>
                {s.value}
                {s.suffix}
              </strong>
              {s.label}
              {s.context && <p className="muted text-xs">{s.context}</p>}
            </div>
          ))}
        </div>

        <section id="about">
          <Heading label={"01 / " + about.label} title={about.heading} />
          <div className="grid lg:grid-cols-12 gap-5">
            <article className="panel lg:col-span-7 lg:row-span-2 lead">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <Tags items={["React.js", "Next.js", "TypeScript"]} />
            </article>
            {about.cards.map((c, i) => (
              <article
                key={c.title}
                className={
                  "panel justify-center relative " +
                  (i < 2 ? "lg:col-span-5" : "lg:col-span-6")
                }
              >
                <div className="eyebrow">{c.title}</div>
                <h3>{c.value || "Core Focus Areas"}</h3>
                {c.description && <p>{c.description}</p>}
                {i === 0 && <BriefcaseBusiness className="corner" />}
                {i === 1 && <MapPin className="corner" />}
                {i === 2 && (
                  <div className="mini">
                    Concept Preview
                    <Tags
                      items={
                        projects
                          .find((p) => p.id === "caflow")
                          ?.plannedFeatures?.slice(0, 4) || []
                      }
                    />
                  </div>
                )}
                {c.items && <Tags items={c.items} />}
              </article>
            ))}
          </div>
        </section>

        <section id="experience">
          <Heading label="02 / Experience" title="My professional journey." />
          <div className="timeline">
            {experience.map((job) => {
              const summary = (
                <div>
                  <div className="row flex-wrap">
                    <h3>{job.role}</h3>
                    {job.current && <small>Current</small>}
                  </div>
                  <p className="accent">{job.company}</p>
                  <p className="muted">
                    {job.period} · {job.location}
                  </p>
                </div>
              );
              return (
                <article className="panel" key={job.id}>
                  {job.bullets.length ? (
                    <details open>
                      <summary>
                        {summary}
                        <ChevronDown />
                      </summary>
                      <p className="mt-4">{job.description}</p>
                      <ul>
                        {job.bullets.slice(0, 5).map((b) => (
                          <li key={b.text}>{b.text}</li>
                        ))}
                      </ul>
                      {job.bullets.length > 5 && (
                        <details>
                          <summary>
                            More responsibilities
                            <ChevronDown />
                          </summary>
                          <ul>
                            {job.bullets.slice(5).map((b) => (
                              <li key={b.text}>{b.text}</li>
                            ))}
                          </ul>
                        </details>
                      )}
                      {job.technologies.length > 0 && (
                        <Tags items={job.technologies} />
                      )}
                    </details>
                  ) : (
                    summary
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section id="projects">
          <Heading label="03 / Projects" title="Selected work." />
          <div className="grid lg:grid-cols-2 gap-6">
            {projects.map((p) => (
              <ProjectCard project={p} key={p.id} />
            ))}
          </div>
        </section>
        <section id="skills">
          <Heading label="04 / Skills" title="My technology toolkit." />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 mb-6">
            {skillGroups[0].skills.map((s, i) => {
              const Icon = techIcons[i] || CodeXml;
              return (
                <div key={s} className="tech">
                  <Icon />
                  {s}
                </div>
              );
            })}
          </div>
          <Skills start={1} end={4} />
          <details className="mt-5">
            <summary className="justify-center! mb-4">
              <span className="closed">Show All Skills</span>
              <span className="opened">Show Fewer Skills</span>
              <ChevronDown />
            </summary>
            <Skills start={4} />
          </details>
        </section>
        <section>
          <div className="eyebrow mb-4">05 / Education</div>
          <div className="panel">
            <div className="row flex-wrap">
              <GraduationCap className="accent" />
              <div className="mr-auto">
                <h3>{education.degree}</h3>
                {education.institution}, {education.location}
              </div>
              <small>{education.graduation}</small>
            </div>
          </div>
        </section>
        <section id="contact">
          <div className="contact grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <Heading label="06 / Contact" title={contact.heading} />
              <p className="lead">{contact.description}</p>
              <div className="row mt-6 flex-wrap">
                <a className="btn" href={contact.primary.href}>
                  <Mail />
                  {contact.primary.label}
                </a>
                <a
                  className="btn secondary"
                  href={resume.href}
                  download={resume.download}
                >
                  <Download />
                  {resume.label}
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 grid gap-5 min-w-0">
              <div className="row">
                <Mail />
                <a className="break-all" href={contact.primary.href}>
                  {profile.email}
                </a>
                <CopyEmail />
              </div>
              <a className="row" href={contact.phone.href}>
                <Phone />
                {contact.phone.label}
              </a>
              <div className="row">
                <MapPin />
                {contact.location}
              </div>
              <Socials />
            </div>
          </div>
        </section>
        <footer className="row flex-wrap justify-between border-t py-8">
          Designed and developed by {profile.name}.
          <a className="row" href="#home">
            Back to Top <ArrowUp />
          </a>
        </footer>
      </main>
    </>
  );
}

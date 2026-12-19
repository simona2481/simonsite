import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { coursework, education, experience, profile, projects, skills } from "@/data/profile";

export const Route = createFileRoute("/")({ component: Home });

const nav = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
];

function Home() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <a href="#top" className="font-display text-lg tracking-tight text-ink">
            S. Carlyle
          </a>
          <nav className="flex flex-wrap justify-end gap-x-4 gap-y-1 text-sm text-muted">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-accent">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-5 pb-24 sm:px-8">
        <section className="grid gap-10 border-b border-line py-14 sm:py-20 lg:grid-cols-[1.4fr_0.8fr] lg:items-end">
          <div>
            <p className="text-sm tracking-[0.18em] text-accent uppercase">Portfolio</p>
            <h1 className="mt-3 font-display text-5xl leading-[1.05] font-medium tracking-tight text-ink sm:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink">{profile.headline}</p>
          </div>
          <aside className="space-y-3 text-sm text-muted">
            <p className="flex items-center gap-2">
              <MapPin className="size-4 text-accent" aria-hidden />
              {profile.location}
            </p>
            <a className="flex items-center gap-2 hover:text-accent" href={`mailto:${profile.email}`}>
              <Mail className="size-4 text-accent" aria-hidden />
              {profile.email}
            </a>
            <a className="flex items-center gap-2 hover:text-accent" href="tel:+17148514672">
              <Phone className="size-4 text-accent" aria-hidden />
              {profile.cell}
            </a>
            <p className="pl-6">Home {profile.home}</p>
          </aside>
        </section>

        <section id="about" className="scroll-mt-20 border-b border-line py-12">
          <SectionLabel>About</SectionLabel>
          <p className="mt-4 max-w-3xl font-display text-2xl leading-snug text-ink">{profile.summary}</p>
        </section>

        <section id="education" className="scroll-mt-20 border-b border-line py-12">
          <SectionLabel>Education</SectionLabel>
          <ul className="mt-6 divide-y divide-line">
            {education.map((item) => (
              <li key={item.school} className="grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:gap-8">
                <div>
                  <h3 className="font-display text-2xl text-ink">{item.school}</h3>
                  <p className="mt-1 text-ink">{item.credential}</p>
                </div>
                <p className="text-sm text-muted sm:text-right">
                  {item.place}
                  <br />
                  {item.when}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section id="experience" className="scroll-mt-20 border-b border-line py-12">
          <SectionLabel>Experience</SectionLabel>
          <ol className="mt-6 space-y-10">
            {experience.map((job) => (
              <li key={job.org}>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-display text-2xl text-ink">{job.role}</h3>
                  <p className="text-sm text-muted">{job.when}</p>
                </div>
                <p className="mt-1 text-sm text-accent">
                  {job.org} · {job.place}
                </p>
                <ul className="mt-3 max-w-3xl list-disc space-y-2 pl-5 text-ink marker:text-accent">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section id="skills" className="scroll-mt-20 border-b border-line py-12">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <SectionLabel>Coursework</SectionLabel>
              <ul className="mt-5 divide-y divide-line">
                {coursework.map((course) => (
                  <li key={course.name} className="flex items-baseline justify-between gap-4 py-3">
                    <span>{course.name}</span>
                    <span className="shrink-0 text-sm text-muted">{course.when}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionLabel>Skills & credentials</SectionLabel>
              <ul className="mt-5 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-line bg-accent-soft px-3 py-1.5 text-sm text-ink"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="projects" className="scroll-mt-20 py-12">
          <SectionLabel>Projects</SectionLabel>
          <p className="mt-4 max-w-2xl text-muted">
            A place for selected work. Cards will appear here as soon as project write-ups and images are added.
          </p>
          {projects.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-line bg-paper-deep/60 px-6 py-10">
              <p className="font-display text-2xl text-ink">Open for the next project</p>
              <p className="mt-2 max-w-lg text-sm text-muted">
                Share screenshots or a short description and this grid will fill with titled cards, tags, and links.
              </p>
            </div>
          ) : (
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {projects.map((project) => (
                <li key={project.title} className="overflow-hidden rounded-xl border border-line bg-paper">
                  {project.image ? (
                    <img src={project.image} alt="" className="aspect-video w-full object-cover" />
                  ) : null}
                  <div className="p-5">
                    <h3 className="font-display text-2xl">{project.title}</h3>
                    <p className="mt-2 text-sm text-muted">{project.summary}</p>
                    <p className="mt-3 text-xs tracking-wide text-accent uppercase">{project.tags.join(" · ")}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>{profile.name}</p>
          <a className="hover:text-accent" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
      </footer>
    </div>
  );
}

function SectionLabel({ children }: { children: string }) {
  return <h2 className="text-xs tracking-[0.2em] text-accent uppercase">{children}</h2>;
}

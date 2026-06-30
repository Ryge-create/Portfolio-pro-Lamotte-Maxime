import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import {
  contact,
  education,
  experiences,
  projects,
  skills,
} from "@/lib/portfolio-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maxime Lamotte — Business Analyst Junior" },
      {
        name: "description",
        content:
          "Portfolio de Maxime Lamotte, Business Analyst Junior : transformation digitale, PMO, AMOA, pilotage de la performance et amélioration continue.",
      },
      {
        property: "og:title",
        content: "Maxime Lamotte — Business Analyst Junior",
      },
      {
        property: "og:description",
        content:
          "Analyse, structuration, recommandations opérationnelles — un profil junior rigoureux orienté résolution de problèmes.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout>
      <Hero />
      <About />
      <Objective />
      <Projects />
      <Skills />
      <Experience />
      <Education />
      <Contact />
    </SiteLayout>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div
        className="absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, var(--ink) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="container-x grid gap-12 py-24 md:py-32 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <div className="mb-6 flex items-center gap-3">
            <span className="hairline" />
            <span className="eyebrow">Portfolio professionnel</span>
          </div>
          <h1 className="font-serif text-5xl leading-[1.05] text-foreground md:text-6xl lg:text-7xl">
            Maxime Lamotte
          </h1>
          <p className="mt-5 text-lg text-ink-soft md:text-xl">
            Business Analyst Junior — Transformation Digitale & Performance
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            J'accompagne les entreprises dans l'analyse de leurs problématiques,
            la structuration de solutions concrètes et l'amélioration continue
            de leurs processus et de leur performance.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Voir mes projets
            </a>
            <a
              href="/CV%20Maxime%20Lamotte.pdf"
              download
              className="inline-flex items-center justify-center rounded-md border border-foreground/15 px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Télécharger mon CV
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-md px-5 py-3 text-sm font-medium text-foreground underline-offset-4 hover:text-primary hover:underline"
            >
              Me contacter →
            </a>
          </div>
        </div>

        <aside className="rounded-lg border border-border/70 bg-card p-6 shadow-[0_1px_0_0_rgba(0,0,0,0.02),0_20px_40px_-30px_rgba(0,0,0,0.15)]">
          <div className="mb-4 flex items-center justify-between">
            <span className="eyebrow">Focus</span>
            <span className="h-2 w-2 rounded-full bg-gold" />
          </div>
          <ul className="divide-y divide-border/70">
            {[
              ["Business Analysis", "Besoins, process, KPI"],
              ["Transformation digitale", "Cadrage & coordination"],
              ["PMO / AMOA", "Suivi, reporting, livrables"],
              ["Performance", "Power BI, dashboards"],
            ].map(([k, v]) => (
              <li key={k} className="flex items-center justify-between py-3">
                <span className="font-medium text-foreground">{k}</span>
                <span className="text-sm text-muted-foreground">{v}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-12 max-w-2xl">
      <div className="mb-4 flex items-center gap-3">
        <span className="hairline" />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 className="font-serif text-3xl text-foreground md:text-4xl">
        {title}
      </h2>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="section-y border-b border-border/60">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <SectionHeader eyebrow="À propos" title="Un profil junior analytique et structuré" />
        <div className="space-y-5 text-base leading-relaxed text-ink-soft">
          <p>
            Diplômé d'un Master E-Business, je souhaite évoluer vers des
            missions de Business Analysis, transformation digitale, PMO ou
            conseil opérationnel. Mes expériences m'ont permis de travailler
            sur l'analyse des besoins, la veille concurrentielle, le suivi de
            KPI, le reporting, la satisfaction client, la coordination projet
            et la formalisation de recommandations opérationnelles.
          </p>
          <p>
            Ce qui me motive : comprendre une problématique, structurer les
            informations, identifier des solutions concrètes et accompagner
            leur mise en œuvre.
          </p>
        </div>
      </div>
    </section>
  );
}

function Objective() {
  return (
    <section className="section-y border-b border-border/60 bg-secondary/40">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <SectionHeader eyebrow="Objectif" title="Mon objectif" />
        <p className="max-w-2xl text-base leading-relaxed text-ink-soft">
          Rejoindre une entreprise ou un cabinet sur un poste junior en
          Business Analysis, transformation digitale, PMO ou amélioration de
          la performance, afin de contribuer à des projets structurants mêlant
          analyse, coordination, reporting, optimisation des processus et
          recommandations opérationnelles.
        </p>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section-y border-b border-border/60">
      <div className="container-x">
        <SectionHeader eyebrow="Projets" title="Cas et livrables" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, idx) => (
            <Link
              key={p.slug}
              to="/projects/$slug"
              params={{ slug: p.slug }}
              className="group flex flex-col rounded-lg border border-border/70 bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_20px_40px_-30px_rgba(0,0,0,0.25)]"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="font-serif text-sm text-gold">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-xs text-muted-foreground transition-colors group-hover:text-primary">
                  Étude de cas →
                </span>
              </div>
              <h3 className="font-serif text-xl leading-snug text-foreground">
                {p.shortTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {p.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border bg-background px-2.5 py-1 text-[11px] text-ink-soft"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section-y border-b border-border/60 bg-secondary/40">
      <div className="container-x">
        <SectionHeader eyebrow="Compétences" title="Ce sur quoi je peux contribuer" />
        <div className="grid gap-6 md:grid-cols-3">
          {skills.map((block) => (
            <div
              key={block.title}
              className="rounded-lg border border-border/70 bg-card p-6"
            >
              <h3 className="font-serif text-lg text-foreground">
                {block.title}
              </h3>
              <span className="mt-2 inline-block h-px w-8 bg-gold" />
              <ul className="mt-5 space-y-2.5">
                {block.items.map((i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-ink-soft"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section-y border-b border-border/60">
      <div className="container-x">
        <SectionHeader eyebrow="Expériences" title="Parcours" />
        <ol className="relative ml-3 border-l border-border">
          {experiences.map((e) => (
            <li key={e.role + e.company} className="relative pb-10 pl-8 last:pb-0">
              <span className="absolute -left-[6px] top-1.5 h-3 w-3 rounded-full border border-primary bg-background" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-lg text-foreground">
                  {e.role} <span className="text-ink-soft">— {e.company}</span>
                </h3>
                <span className="text-xs uppercase tracking-wider text-muted-foreground">
                  {e.period}
                </span>
              </div>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-soft">
                {e.summary}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section-y border-b border-border/60 bg-secondary/40">
      <div className="container-x">
        <SectionHeader eyebrow="Formation" title="Parcours académique" />
        <div className="grid gap-4 sm:grid-cols-2">
          {education.map((e) => (
            <div
              key={e.degree}
              className="flex items-start justify-between gap-4 rounded-lg border border-border/70 bg-card p-5"
            >
              <div>
                <h3 className="font-serif text-base text-foreground">
                  {e.degree}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{e.school}</p>
              </div>
              <span className="h-2 w-2 shrink-0 translate-y-2 rounded-full bg-gold" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section-y">
      <div className="container-x">
        <div className="rounded-xl border border-border/70 bg-card p-10 md:p-14">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="hairline" />
                <span className="eyebrow">Contact</span>
              </div>
              <h2 className="font-serif text-3xl text-foreground md:text-4xl">
                Échangeons sur vos projets
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft">
                Disponible pour échanger autour d'opportunités en Business
                Analysis, transformation digitale, PMO, conseil opérationnel
                ou amélioration de la performance.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center justify-between rounded-md bg-primary px-5 py-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <span>{contact.email}</span>
                <span>→</span>
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between rounded-md border border-foreground/15 px-5 py-4 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <span>LinkedIn</span>
                <span>↗</span>
              </a>
              <a
                href={contact.cvUrl}
                className="inline-flex items-center justify-between rounded-md border border-foreground/15 px-5 py-4 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <span>Télécharger mon CV</span>
                <span>↓</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { projects } from "@/lib/portfolio-data";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.project;
    return {
      meta: p
        ? [
            { title: `${p.shortTitle} — Maxime Lamotte` },
            { name: "description", content: p.description },
            { property: "og:title", content: `${p.shortTitle} — Maxime Lamotte` },
            { property: "og:description", content: p.description },
          ]
        : [],
    };
  },
  notFoundComponent: () => (
    <SiteLayout>
      <div className="container-x section-y text-center">
        <h1 className="font-serif text-3xl">Projet introuvable</h1>
        <Link to="/" className="mt-6 inline-block text-primary underline">
          Retour à l'accueil
        </Link>
      </div>
    </SiteLayout>
  ),
  component: ProjectPage,
});

function ProjectPage() {
  const { project } = Route.useLoaderData();

  return (
    <SiteLayout>
      <article className="border-b border-border/60">
        <div className="container-x pt-16 pb-12 md:pt-24">
          <Link
            to="/"
            hash="projects"
            className="text-sm text-muted-foreground hover:text-primary"
          >
            ← Retour aux projets
          </Link>
          <div className="mt-6 flex items-center gap-3">
            <span className="hairline" />
            <span className="eyebrow">Étude de cas</span>
          </div>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-foreground md:text-5xl">
            {project.title}
          </h1>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.tags.map((t: string) => (
              <span
                key={t}
                className="rounded-full border border-border bg-background px-2.5 py-1 text-[11px] text-ink-soft"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </article>

      <div className="container-x grid gap-12 py-16 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-12">
          <Block title="Contexte">
            <p>{project.context}</p>
          </Block>
          <Block title="Problématique">
            <p className="font-serif text-xl italic leading-relaxed text-foreground">
              « {project.problem} »
            </p>
          </Block>
          <Block title="Méthode">
            <NumberedList items={project.method} />
          </Block>
          <Block title="Livrables">
            <BulletList items={project.deliverables} />
          </Block>
          <Block title="Recommandations">
            <BulletList items={project.recommendations} />
          </Block>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-lg border border-border/70 bg-card p-6">
            <span className="eyebrow">Compétences mobilisées</span>
            <ul className="mt-4 space-y-2.5">
              {project.skills.map((s: string) => (
                <li
                  key={s}
                  className="flex items-start gap-2.5 text-sm text-ink-soft"
                >
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-dashed border-border/80 bg-card/50 p-6 text-sm text-muted-foreground">
            Zone réservée à l'ajout futur d'une capture de dashboard, d'un
            livrable PDF ou d'un lien vers le projet.
          </div>
        </aside>
      </div>
    </SiteLayout>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-serif text-2xl text-foreground">{title}</h2>
      <span className="mt-2 inline-block h-px w-8 bg-gold" />
      <div className="mt-5 text-base leading-relaxed text-ink-soft">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="space-y-3">
      {items.map((i, idx) => (
        <li key={i} className="flex items-start gap-3">
          <span className="font-serif text-sm text-gold">
            {String(idx + 1).padStart(2, "0")}
          </span>
          <span>{i}</span>
        </li>
      ))}
    </ol>
  );
}

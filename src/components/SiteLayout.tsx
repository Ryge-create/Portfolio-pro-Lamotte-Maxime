import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { contact } from "@/lib/portfolio-data";

const navLinks = [
  { label: "À propos", href: "/#about" },
  { label: "Projets", href: "/#projects" },
  { label: "Compétences", href: "/#skills" },
  { label: "Expériences", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="font-serif text-lg tracking-tight text-foreground">
            Maxime <span className="text-primary">Lamotte</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href={`mailto:${contact.email}`}
          className="hidden rounded-md border border-foreground/15 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary md:inline-flex"
        >
          Me contacter
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="container-x flex flex-col gap-4 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Maxime Lamotte. Tous droits réservés.</p>
        <div className="flex gap-6">
          <a href={`mailto:${contact.email}`} className="hover:text-foreground">
            Email
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-foreground"
          >
            LinkedIn
          </a>
          <a href={contact.cvUrl} className="hover:text-foreground">
            CV
          </a>
        </div>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

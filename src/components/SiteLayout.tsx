import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/program", label: "Our Program" },
  { to: "/admissions/parent-registration", label: "Admissions" },
  { to: "/team", label: "Team" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:btn-secondary"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="container-page flex items-center justify-between gap-4 py-4">
          <Link to="/" className="flex items-center gap-2.5" aria-label="Limitless Schools — home">
            <span
              aria-hidden="true"
              className="grid h-10 w-10 place-items-center rounded-full bg-teal text-primary-foreground font-display font-bold"
            >
              L
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-teal-deep">
              Limitless Schools
            </span>
          </Link>
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                className="px-3.5 py-2 rounded-full text-[0.97rem] font-medium text-foreground/80 hover:text-teal-deep hover:bg-muted transition-colors"
                activeProps={{ className: "px-3.5 py-2 rounded-full text-[0.97rem] font-semibold text-teal-deep bg-muted" }}
              >
                {n.label}
              </Link>
            ))}
            <Link to="/admissions/visit" className="ml-2 btn-primary text-[0.95rem]">
              Schedule a Tour
            </Link>
          </nav>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-teal-deep"
          >
            <span aria-hidden="true" className="text-xl">{open ? "✕" : "☰"}</span>
          </button>
        </div>
        {open && (
          <nav aria-label="Mobile" className="lg:hidden border-t border-border bg-background">
            <div className="container-page py-3 flex flex-col gap-1">
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="px-3 py-3 rounded-2xl font-medium text-foreground hover:bg-muted"
                >
                  {n.label}
                </Link>
              ))}
              <Link to="/admissions/visit" onClick={() => setOpen(false)} className="btn-primary mt-2">
                Schedule a Tour
              </Link>
            </div>
          </nav>
        )}
      </header>
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}

function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-muted/40">
      <div className="container-page py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full bg-teal text-primary-foreground font-display font-bold">L</span>
            <span className="font-display text-lg font-semibold text-teal-deep">Limitless Schools</span>
          </div>
          <p className="mt-4 max-w-md text-foreground/80">
            A New Jersey state-approved (NJDOE) private DIR<sup>®</sup> school for children with autism — built on relationships, respect, and a belief that every child can grow.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Limitless Schools is a 501(c)(3) nonprofit organization.
          </p>
        </div>
        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-teal-deep">Visit</h2>
          <address className="not-italic mt-3 text-foreground/85 leading-relaxed">
            1050 Littleton Road<br />
            Parsippany, NJ 07054
          </address>
          <p className="mt-3 text-foreground/85">
            Main: <a className="underline decoration-teal/40 hover:decoration-teal" href="tel:+19732061031">973-206-1031</a><br />
            Tours: <a className="underline decoration-teal/40 hover:decoration-teal" href="tel:+18622193979">862-219-3979</a>
          </p>
        </div>
        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-teal-deep">Explore</h2>
          <ul className="mt-3 space-y-2">
            <li><Link to="/about" className="hover:text-teal-deep">About us</Link></li>
            <li><Link to="/program" className="hover:text-teal-deep">DIR/Floortime program</Link></li>
            <li><Link to="/admissions/parent-registration" className="hover:text-teal-deep">Parent registration</Link></li>
            <li><Link to="/admissions/district-registration" className="hover:text-teal-deep">District registration</Link></li>
            <li><Link to="/contact" className="hover:text-teal-deep">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page py-5 flex flex-col md:flex-row gap-2 items-start md:items-center justify-between text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Limitless Schools. All rights reserved.</p>
          <p>Made with care in Parsippany, New Jersey.</p>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
}) {
  return (
    <section className="container-page pt-14 pb-10 md:pt-20 md:pb-14 rise">
      {eyebrow && (
        <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-plum">
          {eyebrow}
        </p>
      )}
      <h1 className="mt-3 text-4xl md:text-5xl font-bold max-w-3xl">{title}</h1>
      {lead && <p className="mt-5 max-w-2xl text-lg md:text-xl text-foreground/80">{lead}</p>}
    </section>
  );
}
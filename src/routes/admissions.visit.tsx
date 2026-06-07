import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "../components/SiteLayout";

export const Route = createFileRoute("/admissions/visit")({
  head: () => ({
    meta: [
      { title: "Visit Our School — Limitless Schools, Parsippany NJ" },
      { name: "description", content: "Tour Limitless Schools in Parsippany, NJ. Call our tour line at 862-219-3979 to schedule a visit." },
      { property: "og:title", content: "Visit Limitless Schools" },
      { property: "og:description", content: "Come tour our DIR® school in Parsippany, NJ. Call 862-219-3979." },
      { property: "og:url", content: "/admissions/visit" },
    ],
    links: [{ rel: "canonical", href: "/admissions/visit" }],
  }),
  component: Visit,
});

function Visit() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Admissions · Visit"
        title="Come see our campus."
        lead="The best way to know if Limitless is the right fit is to walk through it. We host families for in-person tours — bring your questions, bring your child, bring whatever you need to feel comfortable."
      />
      <section className="container-page grid lg:grid-cols-12 gap-10 pb-10">
        <div className="lg:col-span-7 space-y-5 text-lg text-foreground/85">
          <p>A typical tour includes a walk through our classrooms, sensory spaces, and outdoor areas; a chance to see Floortime in practice (with family permission); and an unhurried conversation with our admissions team about your child.</p>
          <p>We know visiting a new school can be a lot — especially with a child who finds new places hard. Tell us what you need ahead of time and we'll prepare a quieter route, a flexible schedule, or anything else that helps.</p>
        </div>
        <aside className="lg:col-span-5">
          <div className="card-soft bg-teal text-primary-foreground border-teal text-center">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-marigold">Tour line</p>
            <a href="tel:+18622193979" className="mt-3 block font-display text-4xl md:text-5xl font-bold text-primary-foreground tracking-tight">862-219-3979</a>
            <p className="mt-4 text-primary-foreground/85">Call to schedule — a real person will answer and help find a time that works for you.</p>
            <a href="tel:+18622193979" className="btn-primary mt-6 inline-flex">Call now</a>
          </div>
        </aside>
      </section>
      <section className="container-page section-y">
        <h2 className="text-3xl font-bold">What to expect</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {[
            { t: "Plan in advance", d: "We'll find a calm time when classrooms are most representative of an average day." },
            { t: "About 60–90 minutes", d: "Long enough to really see things, short enough to be respectful of your day." },
            { t: "No pressure", d: "Visiting isn't applying. Tour first, decide later." },
          ].map((s) => (
            <article key={s.t} className="card-soft">
              <h3 className="text-xl font-semibold">{s.t}</h3>
              <p className="mt-2 text-foreground/80">{s.d}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/admissions/parent-registration" className="btn-secondary">Start a registration</Link>
          <Link to="/contact" className="btn-ghost">Other ways to contact us</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "../components/SiteLayout";
import { AdmissionForm } from "../components/AdmissionForm";

export const Route = createFileRoute("/admissions/parent-registration")({
  head: () => ({
    meta: [
      { title: "Parent Registration — Limitless Schools" },
      { name: "description", content: "Begin your child's journey at Limitless Schools, a DIR® school for children with autism in Parsippany, NJ." },
      { property: "og:title", content: "Parent Registration — Limitless Schools" },
      { property: "og:description", content: "Start a conversation about your child joining Limitless Schools." },
      { property: "og:url", content: "/admissions/parent-registration" },
    ],
    links: [{ rel: "canonical", href: "/admissions/parent-registration" }],
  }),
  component: ParentReg,
});

function ParentReg() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Admissions · Families"
        title="Ready to join the Limitless community?"
        lead="Take the first step toward an educational experience that honors your child's individuality and celebrates every milestone."
      />
      <section className="container-page grid lg:grid-cols-12 gap-10 pb-16">
        <div className="lg:col-span-7"><AdmissionForm kind="parent" /></div>
        <aside className="lg:col-span-5 space-y-5">
          <div className="card-soft">
            <h2 className="text-xl font-semibold">Other ways to start</h2>
            <ul className="mt-4 space-y-3 text-foreground/85">
              <li>📄 <a className="text-teal-deep underline decoration-teal/40 hover:decoration-teal" href="#">Google Form version (placeholder)</a></li>
              <li>📘 <a className="text-teal-deep underline decoration-teal/40 hover:decoration-teal" href="#">Registration Guide PDF (placeholder)</a></li>
              <li>📞 Call us at <a className="text-teal-deep underline" href="tel:+19732061031">973-206-1031</a></li>
            </ul>
          </div>
          <div className="card-soft bg-plum text-primary-foreground border-plum">
            <h2 className="text-xl font-semibold text-primary-foreground">A note from us</h2>
            <p className="mt-3 text-primary-foreground/90">Reaching out for the first time can feel like a lot. We promise: no scripts, no pressure. Just a real conversation about your child.</p>
          </div>
        </aside>
      </section>
    </SiteLayout>
  );
}
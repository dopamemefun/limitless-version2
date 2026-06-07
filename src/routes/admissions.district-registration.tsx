import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "../components/SiteLayout";
import { AdmissionForm } from "../components/AdmissionForm";

export const Route = createFileRoute("/admissions/district-registration")({
  head: () => ({
    meta: [
      { title: "District Registration — Limitless Schools" },
      { name: "description", content: "Districts and case managers: partner with Limitless Schools to place a student in our DIR® program in Parsippany, NJ." },
      { property: "og:title", content: "District Registration — Limitless Schools" },
      { property: "og:description", content: "Partner with a NJDOE-approved private DIR® school for children with autism." },
      { property: "og:url", content: "/admissions/district-registration" },
    ],
    links: [{ rel: "canonical", href: "/admissions/district-registration" }],
  }),
  component: DistrictReg,
});

function DistrictReg() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Admissions · Districts"
        title="Partner with Limitless Schools."
        lead="By registering a student, your district ensures access to a dynamic, evidence-based program that fosters growth across academic, social, emotional, and sensory domains."
      />
      <section className="container-page grid lg:grid-cols-12 gap-10 pb-16">
        <div className="lg:col-span-7"><AdmissionForm kind="district" /></div>
        <aside className="lg:col-span-5 space-y-5">
          <div className="card-soft">
            <h2 className="text-xl font-semibold">For case managers</h2>
            <ul className="mt-4 space-y-3 text-foreground/85">
              <li>• NJDOE state-approved private school</li>
              <li>• DIR<sup>®</sup>/Floortime program model</li>
              <li>• Embedded related services</li>
              <li>• 501(c)(3) nonprofit</li>
            </ul>
            <p className="mt-5">Questions? Reach Karen McDowell, Curriculum Director, at{" "}
              <a className="text-teal-deep underline" href="mailto:kmcdowell@limitlessasd.com">kmcdowell@limitlessasd.com</a>.
            </p>
          </div>
        </aside>
      </section>
    </SiteLayout>
  );
}
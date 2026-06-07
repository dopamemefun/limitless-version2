import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "../components/SiteLayout";
import { DemoFormNotice, TextField, TextArea } from "../components/FormBits";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Limitless Schools — Parsippany, NJ" },
      { name: "description", content: "Reach Limitless Schools in Parsippany, NJ. Call 973-206-1031, schedule a tour at 862-219-3979, or send a message." },
      { property: "og:title", content: "Contact Limitless Schools" },
      { property: "og:description", content: "Address, phone, and a message form for Limitless Schools in Parsippany, NJ." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Contact" title="We're here. Reach out any way you like." lead="Call us, write to us, or come visit. Real humans answer." />

      <section className="container-page grid lg:grid-cols-2 gap-10 pb-10">
        <div className="card-soft">
          <h2 className="text-2xl font-bold">Visit & call</h2>
          <address className="not-italic mt-4 text-lg text-foreground/85 leading-relaxed">
            Limitless Schools<br />
            1050 Littleton Road<br />
            Parsippany, NJ 07054
          </address>
          <dl className="mt-6 space-y-3">
            <div className="flex gap-3"><dt className="font-semibold w-24">Main</dt><dd><a className="text-teal-deep underline decoration-teal/40 hover:decoration-teal" href="tel:+19732061031">973-206-1031</a></dd></div>
            <div className="flex gap-3"><dt className="font-semibold w-24">Tours</dt><dd><a className="text-teal-deep underline decoration-teal/40 hover:decoration-teal" href="tel:+18622193979">862-219-3979</a></dd></div>
            <div className="flex gap-3"><dt className="font-semibold w-24">Email</dt><dd><a className="text-teal-deep underline decoration-teal/40 hover:decoration-teal break-all" href="mailto:kmcdowell@limitlessasd.com">kmcdowell@limitlessasd.com</a></dd></div>
          </dl>
          <div className="mt-6 rounded-[20px] overflow-hidden border border-border bg-muted/60 aspect-[16/10] grid place-items-center text-muted-foreground">
            <span>Map placeholder — 1050 Littleton Rd, Parsippany, NJ</span>
          </div>
        </div>

        <div className="card-soft">
          <h2 className="text-2xl font-bold">Send a message</h2>
          <DemoFormNotice />
          <form className="mt-5 grid gap-4" onSubmit={(e) => { e.preventDefault(); alert("Thanks! This is a demo form — no message was actually sent."); }}>
            <div className="grid sm:grid-cols-2 gap-4">
              <TextField label="First name" name="first" required />
              <TextField label="Last name" name="last" required />
            </div>
            <TextField label="Email" name="email" type="email" required />
            <TextArea label="Message" name="message" rows={5} required />
            <button type="submit" className="btn-primary w-fit">Send message</button>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}
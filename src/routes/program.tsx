import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "../components/SiteLayout";

export const Route = createFileRoute("/program")({
  head: () => ({
    meta: [
      { title: "Our Program — DIR®/Floortime at Limitless Schools" },
      { name: "description", content: "Inside the day at Limitless Schools: a relationship-based, sensory-sensitive DIR/Floortime program for children with autism in Parsippany, NJ." },
      { property: "og:title", content: "Our DIR®/Floortime Program" },
      { property: "og:description", content: "Relationship-based education for children with autism in Parsippany, NJ." },
      { property: "og:url", content: "/program" },
    ],
    links: [{ rel: "canonical", href: "/program" }],
  }),
  component: Program,
});

function Program() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Our program"
        title="DIR®/Floortime, lived every day."
        lead="The DIR/Floortime model — Developmental, Individual differences, Relationship-based — is the foundation of everything we do. Here's what that looks like in practice."
      />

      <section className="container-page grid lg:grid-cols-2 gap-10 items-center pb-10">
        <div className="overflow-hidden rounded-[28px] aspect-[5/4] bg-muted">
          <img
            src="https://static.wixstatic.com/media/f67426_c07191146651437c8e83d6c737b6bed7~mv2.jpg/v1/fill/w_1200,h_960,al_c,q_85,enc_auto/photo.jpg"
            alt="A teacher and student during a joyful Floortime moment — singing, tickling, and jumping together."
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="space-y-5 text-lg text-foreground/85">
          <h2 className="text-3xl font-bold">Follow the child, build the bridge.</h2>
          <p>Floortime begins with a simple act: getting on the floor and joining a child in what they're doing. From that shared moment, we widen circles of communication, expand play, and slowly bring in more of the world.</p>
          <p>It is not behavior modification. There are no stickers, no compliance drills. The work is to be a person worth connecting with — and then to invite the child a little further out, again and again.</p>
        </div>
      </section>

      <section aria-labelledby="day" className="container-page section-y">
        <h2 id="day" className="text-3xl md:text-4xl font-bold max-w-2xl">A typical day, gently structured.</h2>
        <p className="mt-4 max-w-2xl text-foreground/80 text-lg">
          No two days look exactly the same — but each is built from the same calm building blocks.
        </p>
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { t: "Arrival & regulation", d: "A quiet, predictable welcome. Sensory tools, movement, and time to settle into the day at your child's pace." },
            { t: "Floortime sessions", d: "One-on-one and small-group Floortime led by trained staff, woven through the day." },
            { t: "Academics, in context", d: "Literacy, math, and inquiry tied to real interests and play themes — so learning sticks." },
            { t: "Sensory & movement", d: "Sand, water, music, drumming, climbing, dramatic play. The body is part of the brain." },
            { t: "Speech, OT & related services", d: "Therapies embedded in the classroom and woven into relationships, not isolated from them." },
            { t: "Social-emotional growth", d: "Building shared attention, problem-solving, and emotional vocabulary through real moments together." },
          ].map((b) => (
            <article key={b.t} className="card-soft">
              <div aria-hidden="true" className="h-10 w-10 rounded-2xl bg-plum/15 grid place-items-center text-plum font-display font-bold">◆</div>
              <h3 className="mt-4 text-xl font-semibold">{b.t}</h3>
              <p className="mt-2 text-foreground/80">{b.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-page section-y">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { src: "https://static.wixstatic.com/media/f67426_376a7fd8be1a423583264212c5933257~mv2.jpeg/v1/fill/w_700,h_700,al_c,q_85,enc_auto/p.jpeg", alt: "A student exploring a drum." },
            { src: "https://static.wixstatic.com/media/f67426_70d0d7d4398941aa871ed2448f4af26c~mv2.jpeg/v1/fill/w_700,h_700,al_c,q_85,enc_auto/p.jpeg", alt: "A group drumming circle." },
            { src: "https://static.wixstatic.com/media/f67426_a53a9b09aabc4bf4b7f923470cb1db24~mv2.jpeg/v1/fill/w_700,h_700,al_c,q_85,enc_auto/p.jpeg", alt: "Sand and water play." },
            { src: "https://static.wixstatic.com/media/f67426_c46311a88a574b81959dde9cbebda26f~mv2.jpeg/v1/fill/w_700,h_700,al_c,q_85,enc_auto/p.jpeg", alt: "Dramatic play in the classroom." },
          ].map((g) => (
            <div key={g.src} className="overflow-hidden rounded-[20px] aspect-square bg-muted">
              <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      <section className="container-page section-y">
        <div className="rounded-[28px] bg-teal text-primary-foreground p-8 md:p-14 grid md:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <h2 className="text-3xl font-bold text-primary-foreground">Want to see it in person?</h2>
            <p className="mt-3 text-primary-foreground/90 max-w-xl text-lg">
              The best way to understand our program is to walk through it. We'd love to host you.
            </p>
          </div>
          <Link to="/admissions/visit" className="btn-primary">Schedule a tour</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
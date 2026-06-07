import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { SiteLayout } from "../components/SiteLayout";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Limitless Schools — A DIR® School for Children with Autism" },
      { name: "description", content: "A warm, NJDOE-approved DIR/Floortime school in Parsippany, NJ. Relationship-based education that honors every child." },
      { property: "og:title", content: "Limitless Schools" },
      { property: "og:description", content: "Relationship-based education for children with autism in Parsippany, NJ." },
    ],
  }),
  component: Index,
});

const PHOTOS = {
  playhouse: "https://static.wixstatic.com/media/f67426_a606518613e34976a7210d130b74a46e~mv2.jpg/v1/fill/w_1400,h_1100,al_c,q_85,enc_auto/photo.jpg",
  floortime: "https://static.wixstatic.com/media/f67426_c07191146651437c8e83d6c737b6bed7~mv2.jpg/v1/fill/w_1000,h_800,al_c,q_85,enc_auto/photo.jpg",
  drums: "https://static.wixstatic.com/media/f67426_376a7fd8be1a423583264212c5933257~mv2.jpeg/v1/fill/w_1000,h_800,al_c,q_85,enc_auto/photo.jpeg",
  group: "https://static.wixstatic.com/media/f67426_70d0d7d4398941aa871ed2448f4af26c~mv2.jpeg/v1/fill/w_1000,h_800,al_c,q_85,enc_auto/photo.jpeg",
  sand: "https://static.wixstatic.com/media/f67426_a53a9b09aabc4bf4b7f923470cb1db24~mv2.jpeg/v1/fill/w_1000,h_800,al_c,q_85,enc_auto/photo.jpeg",
  drama: "https://static.wixstatic.com/media/f67426_c46311a88a574b81959dde9cbebda26f~mv2.jpeg/v1/fill/w_1000,h_800,al_c,q_85,enc_auto/photo.jpeg",
  teacher: "https://static.wixstatic.com/media/f67426_0b1d777c9b9f421a9e201b6d28e1444d~mv2.jpg/v1/fill/w_1400,h_1100,al_c,q_85,enc_auto/photo.jpg",
};

function Index() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="container-page pt-10 md:pt-16 pb-10 md:pb-20 rise">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-plum">
              Parsippany, New Jersey · NJDOE-approved
            </p>
            <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05]">
              Every child has the right to be{" "}
              <span className="text-teal">seen, heard, and celebrated.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-foreground/80 max-w-xl">
              Limitless Schools is a warm, relationship-based DIR<sup>®</sup> school for children with autism — where curiosity leads the day and every milestone is honored.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/admissions/visit" className="btn-primary">Schedule a tour</Link>
              <Link to="/program" className="btn-ghost">See our program</Link>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-5 max-w-md">
              <div>
                <dt className="text-sm text-muted-foreground">Founded by</dt>
                <dd className="font-display font-semibold text-teal-deep mt-1">Monica G. Osgood</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Experience</dt>
                <dd className="font-display font-semibold text-teal-deep mt-1">30+ years</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Status</dt>
                <dd className="font-display font-semibold text-teal-deep mt-1">501(c)(3)</dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-[28px] shadow-[0_30px_80px_-30px_oklch(0.30_0.05_250/0.35)] aspect-[5/4] bg-muted">
                <img
                  src={PHOTOS.teacher}
                  alt="A teacher laughs with two students at Limitless Schools."
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              </div>
              <div
                aria-hidden="true"
                className="hidden md:block absolute -bottom-8 -left-8 w-44 h-44 rounded-[28px] overflow-hidden ring-8 ring-background"
              >
                <img src={PHOTOS.drums} alt="" className="h-full w-full object-cover" />
              </div>
              <div
                aria-hidden="true"
                className="hidden md:block absolute -top-6 -right-6 w-32 h-32 rounded-full bg-plum/15"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Welcome strip */}
      <section aria-labelledby="welcome" className="container-page section-y">
        <div className="rounded-[28px] bg-teal text-primary-foreground p-8 md:p-14 grid md:grid-cols-3 gap-8 md:gap-10 items-center">
          <div className="md:col-span-2">
            <h2 id="welcome" className="text-3xl md:text-4xl font-bold text-primary-foreground">
              You are welcome here.
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/90 max-w-2xl">
              Choosing a school is one of the most important decisions you'll make. We're here to make that decision easier — with honest answers, calm conversations, and a campus you're invited to visit any time.
            </p>
          </div>
          <div className="flex md:justify-end">
            <Link to="/admissions/visit" className="btn-primary">Plan your visit</Link>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section aria-labelledby="pillars" className="container-page section-y">
        <h2 id="pillars" className="text-3xl md:text-4xl font-bold max-w-2xl">
          A school built around your child — not the other way around.
        </h2>
        <p className="mt-4 max-w-2xl text-foreground/80 text-lg">
          Our approach grows out of the DIR<sup>®</sup>/Floortime model: meet a child where they are, follow their lead, and build the relationships that make real learning possible.
        </p>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {[
            {
              t: "Relationship first",
              d: "Learning happens through warm, trusted connections. We follow each child's lead and join them in what brings them joy.",
            },
            {
              t: "Individual differences honored",
              d: "Every nervous system is different. We tune the day to your child's sensory profile, regulation needs, and pace.",
            },
            {
              t: "Developmental, not deficit-based",
              d: "We celebrate growth across communication, problem-solving, social-emotional, and academic milestones.",
            },
          ].map((p) => (
            <article key={p.t} className="card-soft">
              <div aria-hidden="true" className="h-12 w-12 rounded-2xl bg-teal/10 grid place-items-center text-teal-deep font-display font-bold">
                ✦
              </div>
              <h3 className="mt-5 text-xl font-semibold">{p.t}</h3>
              <p className="mt-2 text-foreground/80">{p.d}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Photo gallery */}
      <section aria-labelledby="day" className="container-page section-y">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="day" className="text-3xl md:text-4xl font-bold">A day at Limitless.</h2>
            <p className="mt-3 max-w-xl text-foreground/80 text-lg">
              Music, movement, dramatic play, sand and water, big ideas and small wins — captured candidly, by the people who love these kids most.
            </p>
          </div>
          <Link to="/program" className="btn-ghost">Explore the program</Link>
        </div>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {[
            { src: PHOTOS.playhouse, alt: "Two students playing inside a cardboard playhouse.", span: "md:row-span-2 md:col-span-2 aspect-[4/5] md:aspect-auto" },
            { src: PHOTOS.floortime, alt: "A Floortime moment — singing, tickling, and jumping together.", span: "aspect-square" },
            { src: PHOTOS.sand, alt: "A child exploring sand and water at a sensory table.", span: "aspect-square" },
            { src: PHOTOS.group, alt: "Students drumming together in a music circle.", span: "aspect-square" },
            { src: PHOTOS.drama, alt: "Dramatic play in the classroom.", span: "aspect-square" },
          ].map((g) => (
            <div key={g.src} className={`overflow-hidden rounded-[24px] bg-muted ${g.span}`}>
              <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]" />
            </div>
          ))}
        </div>
      </section>

      {/* Quote */}
      <section className="container-page section-y">
        <figure className="rounded-[28px] bg-cream border border-border p-8 md:p-14">
          <p className="font-display text-2xl md:text-3xl leading-[1.3] text-teal-deep max-w-3xl">
            "We don't try to make children fit a program. We build a program around the child."
          </p>
          <figcaption className="mt-5 text-foreground/75">
            Monica G. Osgood, Founder &amp; Executive Director
          </figcaption>
          <p className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">Sample quote — placeholder pending approval.</p>
        </figure>
      </section>

      {/* CTA strip */}
      <section className="container-page section-y">
        <div className="grid md:grid-cols-3 gap-5">
          <Link to="/admissions/parent-registration" className="card-soft hover:-translate-y-0.5 transition-transform">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-plum">For families</p>
            <h3 className="mt-2 text-xl font-semibold">Parent registration</h3>
            <p className="mt-2 text-foreground/80">Start the conversation about your child joining our community.</p>
            <span aria-hidden="true" className="mt-4 inline-flex text-teal-deep font-display font-semibold">Begin →</span>
          </Link>
          <Link to="/admissions/district-registration" className="card-soft hover:-translate-y-0.5 transition-transform">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-plum">For districts</p>
            <h3 className="mt-2 text-xl font-semibold">District registration</h3>
            <p className="mt-2 text-foreground/80">Partner with us to place a student in a dynamic, evidence-based program.</p>
            <span aria-hidden="true" className="mt-4 inline-flex text-teal-deep font-display font-semibold">Learn more →</span>
          </Link>
          <Link to="/admissions/visit" className="card-soft hover:-translate-y-0.5 transition-transform bg-plum text-primary-foreground border-plum">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-marigold">Come see us</p>
            <h3 className="mt-2 text-xl font-semibold text-primary-foreground">Visit our school</h3>
            <p className="mt-2 text-primary-foreground/85">Tour the building, meet the team, ask anything. Call 862-219-3979.</p>
            <span aria-hidden="true" className="mt-4 inline-flex text-marigold font-display font-semibold">Schedule a tour →</span>
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}

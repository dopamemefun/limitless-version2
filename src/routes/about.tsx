import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "../components/SiteLayout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Limitless Schools" },
      { name: "description", content: "Founded by Monica G. Osgood, a pioneer of DIR/Floortime, Limitless Schools is a 501(c)(3) private school in Parsippany, NJ for children with autism." },
      { property: "og:title", content: "About Limitless Schools" },
      { property: "og:description", content: "A nonprofit, NJDOE-approved DIR® school for children with autism." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About us"
        title="A small school with a big idea: children grow through relationships."
        lead="Limitless Schools was founded in Parsippany, New Jersey to give children with autism a place where their individuality is honored and their growth is celebrated — not measured against someone else's milestones."
      />

      <section className="container-page grid lg:grid-cols-12 gap-10 items-start pb-10">
        <div className="lg:col-span-7 space-y-5 text-lg text-foreground/85">
          <p>
            We are a New Jersey state-approved (NJDOE) private school and a 501(c)(3) nonprofit organization. Our entire program is built around the DIR<sup>®</sup>/Floortime model — a developmental, individual-differences, relationship-based approach with decades of evidence behind it.
          </p>
          <p>
            That model isn't a worksheet or a script. It's a way of being with children: noticing what they care about, joining them there, and gently widening their world from inside the relationship they've offered us.
          </p>
          <p>
            Every member of our team — teachers, therapists, administrators — is trained to read a child's cues, respect a child's "no," and celebrate the moments when something clicks. Some of those moments are small. None of them are unimportant.
          </p>
        </div>
        <aside className="lg:col-span-5">
          <div className="card-soft bg-plum text-primary-foreground border-plum">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-marigold">At a glance</p>
            <ul className="mt-4 space-y-3">
              <li><strong className="font-semibold">Location:</strong> 1050 Littleton Road, Parsippany, NJ</li>
              <li><strong className="font-semibold">Approval:</strong> NJDOE state-approved private school</li>
              <li><strong className="font-semibold">Model:</strong> DIR<sup>®</sup>/Floortime</li>
              <li><strong className="font-semibold">Status:</strong> 501(c)(3) nonprofit</li>
              <li><strong className="font-semibold">Ages served:</strong> School-age children with autism <span className="text-marigold">(specific range to confirm)</span></li>
            </ul>
          </div>
        </aside>
      </section>

      <section aria-labelledby="founder" className="container-page section-y">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[28px] aspect-[4/5] bg-muted shadow-[0_20px_60px_-30px_oklch(0.30_0.05_250/0.4)]">
              <img
                src="https://static.wixstatic.com/media/f67426_470420da7a5749ce9a8a1fcdb6a829af~mv2.png"
                alt="Monica G. Osgood, founder and executive director of Limitless Schools."
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-plum">Founder</p>
            <h2 id="founder" className="mt-3 text-3xl md:text-4xl font-bold">Monica G. Osgood</h2>
            <p className="mt-5 text-lg text-foreground/85">
              Monica is a pioneer of the DIR/Floortime model with more than 30 years of experience working with children with autism and their families. She founded Limitless Schools to create the kind of place she had always believed in: relationship-led, sensory-sensitive, and unwaveringly hopeful.
            </p>
            <p className="mt-4 text-lg text-foreground/85">
              She remains deeply involved in day-to-day life on campus, often on the floor with a child, modeling for new teachers what Floortime actually looks like.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/team" className="btn-secondary">Meet the team</Link>
              <Link to="/program" className="btn-ghost">See our approach</Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="values" className="container-page section-y">
        <h2 id="values" className="text-3xl md:text-4xl font-bold max-w-2xl">What we believe.</h2>
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          {[
            { t: "Neurodiversity is a strength.", d: "Different ways of thinking, feeling, and connecting are part of being human — not problems to fix." },
            { t: "Regulation comes first.", d: "A calm body and brain make learning possible. We design the day for sensory comfort, not compliance." },
            { t: "Relationships are the curriculum.", d: "Skills built inside trusted relationships transfer to home, community, and the rest of life." },
            { t: "Families are partners.", d: "You know your child best. We work alongside you, share what we see, and listen to what you see at home." },
          ].map((v) => (
            <article key={v.t} className="card-soft">
              <h3 className="text-xl font-semibold">{v.t}</h3>
              <p className="mt-2 text-foreground/80">{v.d}</p>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
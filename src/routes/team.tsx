import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "../components/SiteLayout";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team & Board — Limitless Schools" },
      { name: "description", content: "Meet the leadership, staff, and board of Limitless Schools — a DIR® school for children with autism in Parsippany, NJ." },
      { property: "og:title", content: "Team & Board — Limitless Schools" },
      { property: "og:description", content: "Founded by Monica G. Osgood and led by a dedicated team and board." },
      { property: "og:url", content: "/team" },
    ],
    links: [{ rel: "canonical", href: "/team" }],
  }),
  component: Team,
});

function initials(name: string) {
  return name.split(" ").filter(Boolean).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

type Leader = { name: string; role: string; email: string; photo?: string; bio?: string };
const leadership: Leader[] = [
  { name: "Monica G. Osgood", role: "Founder & Executive Director", email: "mosgood@limitlessasd.com", photo: "https://static.wixstatic.com/media/f67426_470420da7a5749ce9a8a1fcdb6a829af~mv2.png", bio: "Pioneer of the DIR/Floortime model with 30+ years of experience." },
  { name: "Karen McDowell", role: "Curriculum Director", email: "kmcdowell@limitlessasd.com" },
  { name: "Nina Galione", role: "Human Resources", email: "hr@limitlessasd.com" },
];

const board = ["Art Mahony", "James Lee", "David Krumholtz", "Vanessa Krumholtz", "Seth Rafkin", "Susan Richter", "Abby Rafkin"] as const;

function Avatar({ name, photo }: { name: string; photo?: string }) {
  if (photo) {
    return (
      <div className="h-28 w-28 rounded-full overflow-hidden bg-muted ring-4 ring-cream">
        <img src={photo} alt={`${name}, portrait.`} className="h-full w-full object-cover" loading="lazy" />
      </div>
    );
  }
  return (
    <div aria-hidden="true" className="h-28 w-28 rounded-full grid place-items-center bg-teal/15 text-teal-deep font-display text-2xl font-bold ring-4 ring-cream">
      {initials(name)}
    </div>
  );
}

function Team() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Our people"
        title="The team behind every child's day."
        lead="Educators, therapists, and leaders united by one belief: every child can grow when we listen first."
      />

      <section aria-labelledby="leadership" className="container-page section-y">
        <h2 id="leadership" className="text-3xl font-bold">Leadership</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {leadership.map((m) => (
            <article key={m.name} className="card-soft text-center">
              <div className="flex justify-center"><Avatar name={m.name} photo={m.photo} /></div>
              <h3 className="mt-5 text-xl font-semibold">{m.name}</h3>
              <p className="mt-1 text-plum font-medium">{m.role}</p>
              {m.bio && <p className="mt-3 text-foreground/80">{m.bio}</p>}
              <p className="mt-4">
                <a className="text-teal-deep underline decoration-teal/40 hover:decoration-teal break-all" href={`mailto:${m.email}`}>{m.email}</a>
              </p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">Staff photos and bios coming soon.</p>
      </section>

      <section aria-labelledby="board" className="container-page section-y">
        <h2 id="board" className="text-3xl font-bold">Board of Directors</h2>
        <p className="mt-3 text-foreground/80 max-w-2xl">Our volunteer board guides the strategic direction of Limitless Schools as a 501(c)(3) nonprofit.</p>
        <ul className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {board.map((name) => (
            <li key={name} className="card-soft text-center">
              <div className="flex justify-center"><Avatar name={name} /></div>
              <p className="mt-4 font-semibold">{name}</p>
              <p className="text-sm text-muted-foreground">Board member</p>
            </li>
          ))}
        </ul>
      </section>
    </SiteLayout>
  );
}
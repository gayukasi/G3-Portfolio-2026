import SiteHeader from "../../SiteHeader";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const P = "/work/pawsome";
const COVER = "/about/pawsome-cover.png";
const grotesk = { fontFamily: "var(--font-instrument-sans), sans-serif" } as React.CSSProperties;

const INK = "#143d3a";
const ORANGE = "#f6a93b";
const CREAM = "#faf4e9";

export const metadata: Metadata = {
  title: "Love Indie Year 2021 — The Pawsome People Project · Gayathri Kasilingam",
  description:
    "A fundraising calendar designed & illustrated for The Pawsome People Project — 12 indigenous Indian dog breeds, one per month, to raise funds and awareness for indie rescues. 486 copies sold, ₹50,745 raised.",
};

const META = [
  { k: "Role", v: "Research · Illustration · Layout" },
  { k: "Org", v: "The Pawsome People Project" },
  { k: "Year", v: "2021" },
  { k: "Tools", v: "Procreate · Illustrator · Figma · FigJam" },
];

type Breed = { n: number; name: string; sub?: string; month: string; img: string; body: string };

const BREEDS: Breed[] = [
  {
    n: 1, name: "Indian Pariah", month: "January", img: "card-01-indian-pariah.png",
    body: "The most primitive and ancient breed that belongs to India — a relative of the Dingo, with no trace of genetic tweaking. They share an appearance with primitive pariah-type dogs worldwide: the Basenji (Africa), Dingo and Podengo. Need a guard dog, a family one, or a trekking companion? Indies do it all.",
  },
  {
    n: 2, name: "Indian Spitz", month: "February", img: "card-02-indian-spitz.png",
    body: "A spitz-type breed of the utility group — one of India's most popular dogs through the 1980s and 90s, when strict import rules made foreign breeds hard to get. Don't mistake it for a Pomeranian: it thrives in hot, humid climates despite the long fur.",
  },
  {
    n: 3, name: "Rampur Greyhound", month: "March", img: "card-03-rampur-greyhound.png",
    body: "A sighthound native to the Rampur region of northern India, between Delhi and Bareilly. Originally used to hunt jackals and big cats — lean, muscular, extremely friendly to people, and able to outrun your Labrador.",
  },
  {
    n: 4, name: "Rajapalayam", sub: "or Polygar Hound", month: "April", img: "card-04-rajapalayam.png",
    body: "The royal breed of Tamil Nadu's Virudhunagar district — once used to guard palaces and recorded fighting alongside soldiers in the Polygar and Carnatic wars against the East India Company (1799–1805), hence 'Polygar hound.' Known for its distinctive pink nose and thin white coat.",
  },
  {
    n: 5, name: "Kombai", sub: "or Combai", month: "May", img: "card-05-kombai.png",
    body: "Named after the town of Kombai in Tamil Nadu. A sighthound with a twist — a wide 200°+ field of vision where most counterparts have 270°. Uber-intelligent, muscular, with a trademark black snout.",
  },
  {
    n: 6, name: "Gaddi Kutta", month: "June", img: "card-06-gaddi-kutta.png",
    body: "The Himachali hound-mastiff of the western Himalayas — Himachal Pradesh and Uttarakhand. Large, heavy-built and extremely fluffy; bred for the cold and now a natural shepherd and livestock guardian for the Gaddi tribe.",
  },
  {
    n: 7, name: "Kanni", sub: "Maiden's Beastmaster", month: "July", img: "card-07-kanni.png",
    body: "Kanni means 'pure.' A fiercely loyal Tamil Nadu sighthound bred by the royal families of Tirunelveli and Madurai. Single-coat dogs are Chippiparai; mixed-coat are Kanni. Since the Wildlife Protection Act of 1972, they're kept as guard dogs.",
  },
  {
    n: 8, name: "Bully Kutta", month: "August", img: "card-08-bully-kutta.png",
    body: "The Indian Mastiff — a 16th-century working breed found across Punjab, Haryana and Delhi. Muscular and bulldog-like, trained for hunting and patrol. Some reports say even the Mughal emperor Akbar kept one for the hunt.",
  },
  {
    n: 9, name: "Mudhol Hound", month: "September", img: "card-09-mudhol-hound.png",
    body: "Commonly called the Caravan Hound — a striking Greyhound lookalike, and seriously fast. (This month also marked a happy birthday to The Pawsome People Project.)",
  },
  {
    n: 10, name: "Jonangi", sub: "Jagilam", month: "October", img: "card-10-jonangi.png",
    body: "A hunting-and-herding expert known for digging decent-sized ditches and settling into them. Fun fact — the Jonangi doesn't bark. It yodels.",
  },
  {
    n: 11, name: "Gull Terrier", month: "November", img: "card-11-gull-terrier.png",
    body: "A broad-chested, muscular guard dog sharing heritage with bull terriers and native Indian breeds. With that stance, you'd be foolish to try to pick a fight with one.",
  },
  {
    n: 12, name: "Bakharwal", month: "December", img: "card-12-bakharwal.png",
    body: "A Himalayan livestock guardian of the Gujjar tribe, believed to be closely related to the Tibetan Mastiff — and still herding to this day. We hope you had an amazing year. Happy 2022!",
  },
];

const LEARNINGS = [
  "Good ideas and creativity can impact lives — positively and tangibly.",
  "Levelled up my doodling into production-ready design; learnt a lot about print media and handling CMYK.",
  "Picked up real marketing and logistics by selling and packing the calendars myself.",
  "And it let me sleep peacefully, knowing the work would help save the lives of homeless street dogs.",
];

function Stat({ big, label }: { big: string; label: string }) {
  return (
    <div className="rounded-3xl bg-white/10 px-7 py-8 backdrop-blur-sm">
      <p className="text-[44px] font-semibold leading-none text-white md:text-[56px]" style={grotesk}>{big}</p>
      <p className="mt-3 text-[14px] text-white/70">{label}</p>
    </div>
  );
}

export default function PawsomePage() {
  return (
    <div className="min-h-screen bg-white" style={{ ["--accent" as string]: INK } as React.CSSProperties}>
      <SiteHeader mode="light" />

      {/* ══ HERO ══ */}
      <section style={{ background: ORANGE }}>
        <div className="mx-auto max-w-[1100px] px-5 pb-16 pt-14 md:px-8 md:pb-24 md:pt-20">
          <p className="mono text-[10px] uppercase tracking-[0.24em]" style={{ color: `${INK}B3` }}>
            For the love of dogs · Fundraising initiative
          </p>
          <div className="mt-5 grid items-end gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-14">
            <div>
              <h1 className="text-[42px] font-medium leading-[1.0] tracking-[-0.025em] md:text-[72px]" style={{ ...grotesk, color: INK }}>
                Love Indie Year
              </h1>
              <p className="mt-4 max-w-[500px] text-[16px] leading-[1.6]" style={{ color: `${INK}D9` }}>
                Read it as <em>&ldquo;love in the air&rdquo;</em> — a 2021 calendar featuring 12 indigenous Indian
                dog breeds, one a month, that I designed &amp; illustrated for{" "}
                <span className="font-medium" style={{ color: INK }}>The Pawsome People Project</span>.
              </p>
              <dl className="mt-9 grid max-w-[520px] grid-cols-2 gap-x-8 gap-y-5">
                {META.map((r) => (
                  <div key={r.k}>
                    <dt className="mono text-[10px] uppercase tracking-[0.18em]" style={{ color: `${INK}99` }}>{r.k}</dt>
                    <dd className="mt-1 text-[14px] font-medium leading-snug" style={{ ...grotesk, color: INK }}>{r.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="mx-auto w-[230px] overflow-hidden rounded-3xl shadow-2xl md:w-[300px]">
              <Image src={COVER} alt="Love Indie Year 2021 calendar cover" width={600} height={660} unoptimized priority className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ THE WHY ══ */}
      <section className="bg-white">
        <div className="mx-auto max-w-[760px] px-5 py-16 md:px-8 md:py-24">
          <blockquote className="text-[22px] font-medium leading-[1.4] tracking-[-0.01em] text-[#16181d] md:text-[28px]" style={grotesk}>
            &ldquo;Dogs are one of the best things that happened to mankind. Yet in India, people lean
            towards foreign breeds and overlook our local ones — who are better suited to our climate,
            and complete darlings.&rdquo;
          </blockquote>
          <p className="mt-8 text-[16px] leading-[1.7] text-[#44474d]">
            We at The Pawsome People Project saw a real need for people to understand the goodness of the
            Indian Pariah — our common street dog — and the other breeds special to India. This calendar
            was our way of throwing the limelight on the awesome indigenous dogs that have lived and
            adapted to our way of life for centuries.
          </p>
          <div className="mt-10 rounded-3xl p-6 md:p-7" style={{ background: "color-mix(in srgb, #f6a93b 15%, #ffffff)", outline: "1px solid color-mix(in srgb, #f6a93b 40%, transparent)", outlineOffset: "-1px" }}>
            <p className="mono text-[10px] uppercase tracking-[0.2em]" style={{ color: INK }}>The goal</p>
            <p className="mt-2 text-[20px] font-semibold" style={{ ...grotesk, color: INK }}>Vocal for Local 🐾</p>
            <p className="mt-2 text-[15px] leading-[1.6] text-[#44474d]">
              Create a calendar of 12 indigenous South-Asian breeds to promote the adoption and fostering
              of local dogs — with every rupee of proceeds going to their welfare.
            </p>
          </div>
        </div>
      </section>

      {/* ══ THE TWELVE ══ */}
      <section style={{ background: CREAM }}>
        <div className="mx-auto max-w-[1180px] px-5 py-16 md:px-8 md:py-24">
          <div className="mb-10 md:mb-14">
            <p className="mono text-[10px] uppercase tracking-[0.22em]" style={{ color: `${INK}99` }}>Twelve months · twelve breeds</p>
            <h2 className="mt-3 text-[28px] font-medium tracking-[-0.02em] text-[#16181d] md:text-[36px]" style={grotesk}>
              Every page, illustrated by hand.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {BREEDS.map((b) => (
              <article key={b.n}>
                <div className="overflow-hidden rounded-2xl bg-white shadow-md outline outline-1 -outline-offset-1 outline-black/5">
                  <Image
                    src={`${P}/${b.img}`}
                    alt={`${b.name} — ${b.month} 2021 calendar illustration`}
                    width={720}
                    height={1010}
                    unoptimized
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="mono text-[11px]" style={{ color: `${INK}80` }}>{String(b.n).padStart(2, "0")}</span>
                  <h3 className="text-[18px] font-semibold text-[#16181d]" style={grotesk}>{b.name}</h3>
                  {b.sub ? <span className="text-[13px] italic text-[#8a8c92]">{b.sub}</span> : null}
                  <span className="ml-auto mono text-[10px] uppercase tracking-[0.14em]" style={{ color: ORANGE }}>{b.month}</span>
                </div>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#55565d]">{b.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══ MARKETING ══ */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1100px] px-5 py-16 md:px-8 md:py-24">
          <div className="max-w-[640px]">
            <p className="mono text-[10px] uppercase tracking-[0.22em]" style={{ color: `${INK}99` }}>Marketing &amp; promotion</p>
            <h2 className="mt-3 text-[26px] font-medium tracking-[-0.02em] text-[#16181d] md:text-[32px]" style={grotesk}>
              Selling it took design too.
            </h2>
            <p className="mt-5 text-[16px] leading-[1.7] text-[#44474d]">
              I built the launch campaign — eye-catching Instagram posts, product mockups and a clear
              fundraising ask at ₹250 a calendar — all pointing to one message: every rupee goes to the
              well-being of street dogs.
            </p>
          </div>
          <div className="mt-10 overflow-hidden rounded-3xl bg-[#f6a93b] shadow-xl outline outline-1 -outline-offset-1 outline-black/10">
            <Image
              src={`${P}/social-posts.png`}
              alt="Love Indie Year social media launch posts and product mockups"
              width={1200}
              height={1750}
              unoptimized
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </section>

      {/* ══ RESULTS ══ */}
      <section style={{ background: INK }}>
        <div className="mx-auto max-w-[1100px] px-5 py-16 md:px-8 md:py-24">
          <p className="mono text-[10px] uppercase tracking-[0.22em] text-white/50">The results</p>
          <h2 className="mt-3 max-w-[620px] text-[26px] font-medium leading-[1.25] tracking-[-0.01em] text-white md:text-[34px]" style={grotesk}>
            Real dogs, real support — not a concept deck.
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Stat big="486" label="calendars sold" />
            <Stat big="₹50,745" label="raised for dog welfare" />
          </div>

          <div className="mt-14">
            <p className="mono text-[10px] uppercase tracking-[0.22em] text-white/50">What I took away</p>
            <ul className="mt-6 grid grid-cols-1 gap-x-10 gap-y-5 md:grid-cols-2">
              {LEARNINGS.map((l) => (
                <li key={l} className="flex gap-3 text-[15px] leading-[1.6] text-white/85">
                  <span style={{ color: ORANGE }}>→</span>
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-14 flex flex-wrap gap-3">
            <Link
              href="/about"
              className="rounded-full px-5 py-2.5 text-[13px] font-medium transition-opacity hover:opacity-85"
              style={{ background: ORANGE, color: INK }}
            >
              ← Back to about
            </Link>
            <a
              href="mailto:gayathrikasilingam@gmail.com"
              className="rounded-full border border-white/25 px-5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-white hover:text-[#16181d]"
            >
              Work with me →
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0e0e10]">
        <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-4 px-5 py-8 md:px-8">
          <Link href="/" className="rounded-full border border-white/20 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-white hover:text-[#0e0e10]">
            ↑ Back to home
          </Link>
          <p className="mono text-[10.5px] text-white/30">© 2026 Gayathri Kasilingam + her hazelnut lattes ☕</p>
        </div>
      </footer>
    </div>
  );
}

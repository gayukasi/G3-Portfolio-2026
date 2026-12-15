import LazyVideo from "../../LazyVideo";

/* Competitive research — bento: Fireworks (big, screenshot) | Baseten (video) / Vast (text). */

const dm = { fontFamily: "var(--font-instrument-sans), sans-serif" } as React.CSSProperties;
const BASE = "/work/packet_ai/research/";

function Head({ domain, name, title }: { domain: string; name: string; title: string }) {
  return (
    <div className="flex items-start gap-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        src={`https://www.google.com/s2/favicons?domain=${domain}&sz=128`}
        className="size-11 shrink-0 rounded-full bg-white object-contain p-2 shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
        loading="lazy"
      />
      <div className="min-w-0">
        <p className="cs-muted text-[13px] leading-tight" style={dm}>{name}</p>
        <p className="mt-1.5 text-[19px] font-semibold leading-[1.22] tracking-[-0.01em] text-white md:text-[21px]" style={dm}>
          {title}
        </p>
      </div>
    </div>
  );
}

/* Media sits inset from the top-left and bleeds off the bottom-right, like a cropped window. */
function Frame({ children, className = "", fill = false }: { children: React.ReactNode; className?: string; fill?: boolean }) {
  return (
    <div className={`relative flex flex-col overflow-hidden border-b border-white/[0.06] bg-[#26262d] pl-6 pt-6 md:pl-8 md:pt-8 ${className}`}>
      <div className={`relative overflow-hidden rounded-tl-lg shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] ${fill ? "flex-1" : ""}`}>{children}</div>
    </div>
  );
}

export default function ResearchBento() {
  return (
    <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] md:grid-rows-[auto_auto]">
      {/* Fireworks */}
      <article className="cs-card flex flex-col overflow-hidden rounded-2xl border md:row-span-2">
        <Frame className="aspect-[16/8.4] md:aspect-auto md:min-h-[300px] md:flex-1" fill>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BASE + "fireworks-usage.webp"}
            alt="Fireworks AI model page: choose Serverless, Dedicated or Training for Kimi K3.1 Pro"
            className="absolute inset-0 h-full w-full object-cover object-left-top"
            loading="lazy"
          />
        </Frame>
        <div className="flex shrink-0 flex-col gap-4 p-6 md:p-8">
          <Head domain="fireworks.ai" name="Fireworks AI" title="One destination, many ways in." />
          <p className="cs-soft text-[14px] leading-[1.7] md:pl-[60px] md:text-[15px]" style={dm}>
            Serverless and dedicated deployments are reachable straight from the sidebar <em>or</em>&nbsp;from a
            model&rsquo;s page &mdash; the core UI stays the same either way. More paths to map, but the product stays
            tightly encapsulated. It shaped how packet presents serverless vs reserved.
          </p>
        </div>
      </article>

      {/* Baseten */}
      <article className="cs-card flex flex-col overflow-hidden rounded-2xl border">
        <Frame>
          <LazyVideo
            sources={[[BASE + "baseten-copykey.mp4", "video/mp4"]]}
            poster={BASE + "baseten-poster.jpg"}
            className="block h-auto w-[112%] max-w-none"
            aria-label="Baseten: generating an API key in one click"
          />
        </Frame>
        <div className="flex flex-col gap-3 p-6">
          <Head domain="baseten.co" name="Baseten" title="One-click API key." />
          <p className="cs-soft text-[14px] leading-[1.65]" style={dm}>
            Who wants to go hunting for an API key? Generate, copy, done &mdash; packet got the same frictionless copy.
          </p>
        </div>
      </article>

      {/* Vast */}
      <article className="cs-card flex flex-col gap-3 rounded-2xl border p-6">
        <Head domain="vast.ai" name="Vast AI" title="Paused instances still bill — and nothing says so." />
        <p className="cs-soft text-[14px] leading-[1.65]" style={dm}>
          I burned ~$30 of company cash before noticing. In packet, pausing or queueing spells out exactly what you&rsquo;re
          still paying for &mdash; nobody wants those support calls.
        </p>
      </article>
    </div>
  );
}

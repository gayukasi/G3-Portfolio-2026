import Image from "next/image";
import Link from "next/link";

/* ────────────────────────────────────────────────
   Case-study building blocks (shared by /work/* pages)
   Theme-aware: wrap content in <Section tone="light|dark"> and the
   colour utilities (cs-fg / cs-muted / cs-accent …) adapt automatically.
──────────────────────────────────────────────── */

const SITE_NAV = [
  { label: "Work", href: "/#work" },
  { label: "Selected", href: "/#selected" },
  { label: "Craft", href: "/#craft" },
  { label: "About", href: "/#about" },
];

// Full site nav matching the homepage TopNav (G3 logo + section links).
// `light` swaps to a white bar with dark logo/links for light-themed pages.
export function SiteNav({ light = false }: { light?: boolean }) {
  const bar = light
    ? "border-black/10 bg-white/85"
    : "border-white/10 bg-[#0b0b0c]/85";
  const link = light
    ? "text-black/55 hover:text-black"
    : "text-white/60 hover:text-white";
  const contact = light
    ? "border-transparent bg-[#0b0b0c] text-white"
    : "border-white/15 bg-white text-[#0b0b0c]";
  return (
    <header className={`sticky top-0 z-50 border-b backdrop-blur-md ${bar}`}>
      <nav className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-5 md:px-8">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center">
            <img
              src={light ? "/images/g3-logo-dark.svg" : "/images/g3-logo.svg"}
              alt="G3 — Gayathri Kasilingam"
              style={{ height: "30px", width: "auto" }}
            />
          </Link>
          <div className="hidden items-center gap-1 md:flex">
            {SITE_NAV.map((n) => (
              <Link
                key={n.label}
                href={n.href}
                className={`rounded-md px-3 py-1.5 text-[13px] transition-colors ${link}`}
              >
                {n.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/#work"
            className={`hidden text-[13px] transition-colors sm:inline ${link}`}
          >
            all work
          </Link>
          <a
            href="mailto:gayathrikasilingam@gmail.com"
            className={`rounded-full border px-4 py-1.5 text-[13px] font-medium transition-opacity hover:opacity-80 ${contact}`}
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}

export function CaseNav({ light = false }: { light?: boolean }) {
  const bar = light
    ? "border-black/10 bg-white/85"
    : "border-white/10 bg-[#0b0b0c]/85";
  const link = light
    ? "text-black/55 hover:text-black"
    : "text-white/60 hover:text-white";
  const contact = light
    ? "border-transparent bg-[#0b0b0c] text-white"
    : "border-white/15 bg-white text-[#0b0b0c]";
  return (
    <header className={`sticky top-0 z-50 border-b backdrop-blur-md ${bar}`}>
      <nav className="mx-auto flex h-14 max-w-[1100px] items-center justify-between px-5 md:px-8">
        <Link
          href="/"
          className={`flex items-center gap-2.5 ${light ? "text-[#0b0b0c]" : "text-white"}`}
        >
          <span
            className={`flex h-6 w-6 items-center justify-center rounded-full border ${light ? "border-black/40" : "border-white/40"}`}
          >
            <span className={`h-2 w-2 rounded-full ${light ? "bg-[#0b0b0c]" : "bg-white"}`} />
          </span>
          <span className="text-[14px] font-medium tracking-tight">Gayathri</span>
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/#work"
            className={`hidden text-[13px] transition-colors sm:inline ${link}`}
          >
            all work
          </Link>
          <a
            href="mailto:gayathrikasilingam@gmail.com"
            className={`rounded-full border px-4 py-1.5 text-[13px] font-medium transition-opacity hover:opacity-80 ${contact}`}
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}

export function Section({
  tone = "dark",
  className = "",
  children,
}: {
  tone?: "dark" | "light" | "light-2";
  className?: string;
  children: React.ReactNode;
}) {
  const cls =
    tone === "light" ? "sect-light" : tone === "light-2" ? "sect-light-2" : "sect-dark";
  return <section className={`${cls} ${className}`}>{children}</section>;
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="mono cs-soft text-[11px] uppercase tracking-[0.16em]">{children}</span>
  );
}

export function Prose({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[720px] px-5 md:px-8 ${className}`}>{children}</div>
  );
}

export function Wide({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[980px] px-5 md:px-8 ${className}`}>{children}</div>
  );
}

export function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="mono cs-accent mb-3 text-[11px] uppercase tracking-[0.2em]">{children}</p>
  );
}

export function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="cs-fg text-balance text-[26px] font-medium leading-[1.2] tracking-[-0.02em] md:text-[34px]"
      style={{ fontFamily: "var(--font-instrument-sans), sans-serif" }}
    >
      {children}
    </h2>
  );
}

export function Lead({ children }: { children: React.ReactNode }) {
  return <p className="cs-soft text-pretty text-[15px] leading-[1.75] md:text-[16px]">{children}</p>;
}

export function Body({ children }: { children: React.ReactNode }) {
  return <p className="cs-muted text-pretty text-[14.5px] leading-[1.8]">{children}</p>;
}

export function Figure({
  src,
  alt,
  width,
  height,
  caption,
  rounded = true,
  priority = false,
  bg,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  rounded?: boolean;
  priority?: boolean;
  bg?: string;
}) {
  return (
    <figure className="my-3">
      <div
        className={`cs-border overflow-hidden border ${rounded ? "rounded-2xl" : ""}`}
        style={bg ? { backgroundColor: bg } : undefined}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          unoptimized
          className="h-auto w-full"
        />
      </div>
      {caption ? (
        <figcaption className="mono cs-dim mt-3 text-center text-[12px]">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

export function VideoBlock({
  src,
  caption,
  rounded = true,
}: {
  src: string;
  caption?: string;
  rounded?: boolean;
}) {
  return (
    <figure className="my-3">
      <div className={`cs-border overflow-hidden border ${rounded ? "rounded-2xl" : ""}`}>
        {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
        <video
          className="h-auto w-full"
          src={src}
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="metadata"
        />
      </div>
      {caption ? (
        <figcaption className="mono cs-dim mt-3 text-center text-[12px]">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

export function Quote({
  children,
  author,
}: {
  children: React.ReactNode;
  author: string;
}) {
  return (
    <blockquote className="cs-card my-4 rounded-2xl border p-6 md:p-7">
      <span className="serif-accent cs-accent block text-[40px] leading-none opacity-60">“</span>
      <p
        className="cs-fg -mt-3 text-[17px] leading-[1.55] md:text-[19px]"
        style={{ fontFamily: "var(--font-instrument-sans), sans-serif" }}
      >
        {children}
      </p>
      <footer className="mono cs-accent mt-4 text-[12px] uppercase tracking-[0.12em]">
        💬 {author}
      </footer>
    </blockquote>
  );
}

export function BeforeAfter({
  before,
  after,
  bg,
}: {
  before: { src: string; alt: string; width: number; height: number };
  after: { src: string; alt: string; width: number; height: number };
  bg?: string;
}) {
  return (
    <div className="my-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
      {[
        { label: "Before", data: before, cls: "cs-dim" },
        { label: "⭐ After", data: after, cls: "cs-accent" },
      ].map((c) => (
        <div key={c.label} className="flex flex-col gap-2">
          <span className={`mono text-[11px] uppercase tracking-[0.14em] ${c.cls}`}>
            {c.label}
          </span>
          <div
            className="cs-border overflow-hidden rounded-xl border"
            style={bg ? { backgroundColor: bg } : undefined}
          >
            <Image
              src={c.data.src}
              alt={c.data.alt}
              width={c.data.width}
              height={c.data.height}
              unoptimized
              className="h-auto w-full"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function Steps({ items }: { items: { n: string; text: string }[] }) {
  return (
    <ol className="my-4 flex flex-col gap-3">
      {items.map((it) => (
        <li key={it.n} className="cs-card flex items-start gap-4 rounded-xl border p-4">
          <span className="mono cs-accent flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current text-[12px]">
            {it.n}
          </span>
          <span className="cs-muted pt-0.5 text-[14.5px] leading-[1.6]">{it.text}</span>
        </li>
      ))}
    </ol>
  );
}

/* ── The three "how I went beyond" icons (from the original site, purple) ── */

export function AwsIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M11.2758 12.6881C11.2308 14.1038 11.9383 14.7306 11.9558 15.1288C11.9474 15.2098 11.9198 15.2877 11.8753 15.3558C11.8307 15.424 11.7704 15.4805 11.6995 15.5206L10.8995 16.0806C10.796 16.1532 10.6739 16.1948 10.5476 16.2006C10.5208 16.1994 10.0358 16.315 9.26763 14.6C8.79902 15.185 8.20275 15.655 7.52449 15.9741C6.84623 16.2931 6.10395 16.4527 5.3545 16.4406C4.337 16.4963 1.5795 15.8631 1.72138 12.9275C1.622 10.535 3.85013 9.04876 6.1545 9.17439C6.59825 9.17564 7.5045 9.19751 9.09138 9.56626V8.59001C9.2595 6.93626 8.17263 5.65314 6.29075 5.84564C6.14075 5.84626 5.07825 5.81439 3.42575 6.47751C2.96575 6.68876 2.907 6.65376 2.75388 6.65376C2.29075 6.65376 2.48138 5.31126 2.57013 5.14126C2.89575 4.74126 4.81138 3.99439 6.69138 4.00501C7.9484 3.89386 9.19869 4.28181 10.172 5.08501C10.5676 5.52759 10.8694 6.04575 11.0592 6.6082C11.249 7.17064 11.3229 7.76572 11.2764 8.35751L11.2758 12.6881ZM5.8745 14.7125C7.90138 14.6831 8.7595 13.4644 8.95513 12.8081C9.10888 12.18 9.08325 11.7825 9.08325 11.0956C8.47888 10.9506 7.60888 10.7925 6.61075 10.7913C5.66388 10.72 3.9345 11.1431 4.002 12.8075C3.9245 13.8569 4.697 14.77 5.8745 14.7125ZM16.557 16.1531C16.0658 16.1981 15.837 15.8494 15.7645 15.505L12.652 5.21439C12.5914 5.04064 12.5514 4.86126 12.532 4.67814C12.5205 4.60264 12.5395 4.52567 12.5847 4.46414C12.63 4.40262 12.6978 4.36157 12.7733 4.35001C12.7883 4.34751 12.6401 4.35001 14.1639 4.35001C14.7126 4.29501 14.8914 4.72689 14.9483 4.99814L17.1808 13.8L19.2533 4.99814C19.2864 4.79689 19.437 4.30626 20.0533 4.35814H21.1258C21.2614 4.34689 21.8201 4.32689 21.9183 5.00626L24.007 13.9206L26.3114 5.00626C26.3414 4.87001 26.4814 4.29564 27.1039 4.35814H28.3364C28.3895 4.35001 28.7208 4.30751 28.6645 4.89439C28.6376 5.01001 28.8776 4.22814 25.3676 15.5131C25.2958 15.8575 25.0664 16.2063 24.5751 16.1613H23.407C22.7233 16.2331 22.6251 15.5575 22.6145 15.4894L20.542 6.91876L18.4933 15.4806C18.4833 15.5488 18.3851 16.2244 17.7008 16.1525H16.557V16.1531ZM33.6495 16.505C33.282 16.5056 31.5295 16.4863 30.0645 15.7369C29.9186 15.6751 29.7943 15.5714 29.7073 15.4389C29.6204 15.3063 29.5749 15.151 29.5764 14.9925V14.3206C29.5764 13.7925 29.9639 13.8894 30.1283 13.9525C30.7558 14.2063 31.1582 14.3988 31.9289 14.5525C34.2195 15.0231 35.227 14.4088 35.4739 14.2725C36.2958 13.7844 36.3608 12.6675 35.802 12.0881C35.147 11.5388 34.8345 11.5181 32.4814 10.7756C32.1914 10.695 29.7501 9.92501 29.7445 7.50314C29.7064 5.73814 31.3101 3.99189 34.0895 4.00626C34.8814 4.00564 36.9914 4.26439 37.5626 4.98251C37.647 5.11314 37.6889 5.26689 37.6826 5.42251V6.05439C37.6826 6.33189 37.5814 6.47064 37.3783 6.47064C36.8964 6.41689 36.0414 5.77251 34.3058 5.79876C33.8751 5.77626 31.8126 5.85564 31.9051 7.35939C31.8783 8.54439 33.5683 8.98876 33.7614 9.04001C36.0401 9.72564 36.802 9.83939 37.7064 10.8888C38.7776 12.2794 38.2001 13.9075 37.9783 14.3538C36.7858 16.6969 33.702 16.5063 33.6495 16.505ZM36.162 23.0588C31.7851 26.2913 25.4314 28.0119 20.0064 28.0119C12.6864 28.0601 5.61314 25.3686 0.177001 20.4663C-0.231124 20.0981 0.128876 19.5938 0.625126 19.8744C6.65541 23.3239 13.483 25.1363 20.4301 25.1319C25.6181 25.1041 30.7494 24.0517 35.5295 22.035C36.2657 21.7225 36.8901 22.5225 36.162 23.0588ZM37.9864 20.9781C37.4264 20.2581 34.2814 20.6419 32.8732 20.81C32.4489 20.8581 32.377 20.49 32.7614 20.2181C35.2658 18.4575 39.3789 18.9619 39.8514 19.5538C40.3233 20.1456 39.7233 24.2669 37.3789 26.2356C37.0189 26.54 36.6745 26.3794 36.8345 25.9794C37.362 24.6513 38.5464 21.6988 37.9864 20.9781Z" />
    </svg>
  );
}

export function StorybookIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M26.8369 0.503072L25.1084 0.610822L25.2431 4.20507C25.2501 4.40382 25.0209 4.51982 24.8646 4.39657L23.7071 3.48407L22.3359 4.52457C22.3006 4.55139 22.2583 4.56759 22.2142 4.5713C22.17 4.575 22.1257 4.56605 22.0864 4.54549C22.0471 4.52493 22.0145 4.49362 21.9923 4.4552C21.9702 4.41679 21.9595 4.37287 21.9614 4.32857L22.1156 0.797821L4.96861 1.87007C4.56073 1.89549 4.17893 2.07935 3.90475 2.3824C3.63056 2.68545 3.48571 3.08368 3.50111 3.49207L4.46611 29.2016C4.48085 29.5944 4.64277 29.9673 4.91972 30.2462C5.19668 30.5252 5.56842 30.6898 5.96111 30.7073L26.8641 31.6458C27.0754 31.6552 27.2864 31.6217 27.4845 31.5474C27.6825 31.4731 27.8634 31.3594 28.0164 31.2133C28.1692 31.0671 28.2909 30.8915 28.3741 30.6971C28.4572 30.5026 28.5002 30.2933 28.5004 30.0818V2.06607C28.5004 1.85216 28.4567 1.6405 28.3718 1.44417C28.2868 1.24783 28.1626 1.071 28.0066 0.924571C27.8508 0.778121 27.6666 0.665163 27.4654 0.592668C27.2642 0.520173 27.0503 0.48968 26.8369 0.503072ZM16.4719 5.79982C20.5489 5.79982 22.7754 7.98057 22.7754 12.1296C22.2244 12.5578 18.1204 12.8496 18.1204 12.2403C18.2069 9.91532 17.1661 9.81357 16.5879 9.81357C16.0384 9.81357 15.1131 9.97907 15.1131 11.2246C15.1131 14.2966 23.0356 14.1308 23.0356 20.3306C23.0356 23.8181 20.2019 25.7443 16.5879 25.7443C12.8579 25.7443 9.59861 24.2353 9.96661 19.0036C10.1111 18.3893 14.8529 18.5353 14.8529 19.0036C14.7954 21.1623 15.2866 21.7973 16.5296 21.7973C17.4839 21.7973 17.9179 21.2716 17.9179 20.3858C17.9179 17.2306 10.1111 17.1201 10.1111 11.3356C10.1111 8.01432 12.3954 5.79982 16.4719 5.79982Z" />
    </svg>
  );
}

export function SparkleIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.1428 7.26408C12.9401 4.93075 16.1641 4.86008 17.1095 7.05208L17.1895 7.26542L18.2655 10.4121C18.5121 11.1337 18.9105 11.7941 19.434 12.3486C19.9575 12.9032 20.5939 13.339 21.3001 13.6267L21.5895 13.7347L24.7361 14.8094C27.0695 15.6067 27.1401 18.8307 24.9495 19.7761L24.7361 19.8561L21.5895 20.9321C20.8676 21.1785 20.207 21.5769 19.6522 22.1004C19.0974 22.6239 18.6613 23.2604 18.3735 23.9667L18.2655 24.2547L17.1908 27.4027C16.3935 29.7361 13.1695 29.8067 12.2255 27.6161L12.1428 27.4027L11.0681 24.2561C10.8217 23.5342 10.4233 22.8736 9.89979 22.3188C9.37629 21.764 8.73986 21.3279 8.03347 21.0401L7.74547 20.9321L4.59881 19.8574C2.26414 19.0601 2.19347 15.8361 4.38547 14.8921L4.59881 14.8094L7.74547 13.7347C8.46712 13.4882 9.12749 13.0897 9.68204 12.5662C10.2366 12.0427 10.6724 11.4063 10.9601 10.7001L11.0681 10.4121L12.1428 7.26408ZM25.3335 2.66675C25.5829 2.66675 25.8274 2.73672 26.039 2.86871C26.2507 3.0007 26.4211 3.18942 26.5308 3.41341L26.5948 3.56942L27.0615 4.93742L28.4308 5.40408C28.6808 5.48901 28.8999 5.64624 29.0604 5.85584C29.221 6.06544 29.3157 6.31797 29.3325 6.58144C29.3494 6.84491 29.2876 7.10746 29.1551 7.3358C29.0226 7.56414 28.8253 7.748 28.5881 7.86408L28.4308 7.92808L27.0628 8.39475L26.5961 9.76408C26.5111 10.014 26.3537 10.233 26.144 10.3934C25.9344 10.5538 25.6818 10.6483 25.4183 10.665C25.1549 10.6818 24.8924 10.6199 24.6641 10.4873C24.4359 10.3546 24.2521 10.1572 24.1361 9.92008L24.0721 9.76408L23.6055 8.39608L22.2361 7.92942C21.9862 7.84449 21.767 7.68726 21.6065 7.47766C21.446 7.26806 21.3513 7.01552 21.3344 6.75205C21.3176 6.48858 21.3793 6.22604 21.5118 5.9977C21.6444 5.76936 21.8417 5.5855 22.0788 5.46942L22.2361 5.40541L23.6041 4.93875L24.0708 3.56942C24.1607 3.30598 24.3308 3.07729 24.5573 2.91541C24.7837 2.75353 25.0551 2.66658 25.3335 2.66675Z" />
    </svg>
  );
}

export function CaseFooter({
  next,
}: {
  next: { href: string; kicker: string; title: string };
}) {
  return (
    <footer className="border-t border-white/10 bg-[#0c2b29]">
      <div className="mx-auto max-w-[1100px] px-5 py-14 md:px-8 md:py-20">
        <Link href={next.href} className="group block">
          <span className="mono text-[11px] uppercase tracking-[0.2em] text-white/50">
            Next project →
          </span>
          <p className="mono mt-4 text-[12px] uppercase tracking-[0.14em] text-emerald-300/70">
            {next.kicker}
          </p>
          <h3
            className="mt-2 max-w-[760px] text-[24px] font-medium leading-[1.25] tracking-[-0.015em] text-white transition-colors group-hover:text-emerald-200 md:text-[32px]"
            style={{ fontFamily: "var(--font-instrument-sans), sans-serif" }}
          >
            {next.title}
          </h3>
        </Link>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <div className="flex flex-wrap gap-3">
            <a
              href="https://www.linkedin.com/in/gayathrikasilingam/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-white hover:text-[#0c2b29]"
            >
              LinkedIn →
            </a>
            <a
              href="https://docs.google.com/document/d/1dlznaTSf9RsZ2UHsXq9CVpISUCR7dwRYrii5sN3JdMU/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-white hover:text-[#0c2b29]"
            >
              Resume →
            </a>
            <Link
              href="/"
              className="rounded-full border border-white/20 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-white hover:text-[#0c2b29]"
            >
              ↑ Back to home
            </Link>
          </div>
          <p className="mono text-[10.5px] text-white/30">
            © 2026 Gayathri Kasilingam + her hazelnut lattes ☕
          </p>
        </div>
      </div>
    </footer>
  );
}

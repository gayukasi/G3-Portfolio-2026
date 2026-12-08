// Pawsome section removed from src/app/about/page.tsx on 2026-12-08 (paste back above <SiteFooter />)
      {/* ══ FOR THE LOVE OF DOGS — Pawsome People Project ══ */}
      <section style={{ background: "#f6a93b" }}>
        <div className="mx-auto max-w-[1100px] px-5 py-16 md:px-8 md:py-24">
          <div className="grid items-center gap-10 md:grid-cols-[0.92fr_1.08fr] md:gap-14">
            {/* Left — text + cover */}
            <div>
              <p className="mono text-[10px] uppercase tracking-[0.24em] text-[#143d3a]/70">For the love of dogs</p>
              <h2
                className="mt-4 text-[32px] font-medium leading-[1.08] tracking-[-0.02em] text-[#143d3a] md:text-[42px]"
                style={grotesk}
              >
                Design Co-Head at The Pawsome People Project.
              </h2>
              <p className="mt-5 max-w-[460px] text-[15px] leading-[1.6] text-[#143d3a]/80">
                I co-led all social-media &amp; fundraising design for this animal-welfare
                nonprofit — including <span className="font-medium text-[#143d3a]">Love Indie Year 2021</span>, a
                calendar I designed &amp; illustrated celebrating 12 indigenous Indian breeds, to
                raise funds and awareness for indie rescues.
              </p>
              <Link
                href="/work/pawsome"
                className="mt-7 inline-flex items-center gap-1.5 rounded-full bg-[#143d3a] px-5 py-2.5 text-[13px] font-medium text-white transition-opacity hover:opacity-85"
              >
                View the case study →
              </Link>

              <div className="mt-9 w-[180px] overflow-hidden rounded-2xl shadow-lg md:w-[210px]">
                <Image
                  src={`${A}/pawsome-cover.png`}
                  alt="Love Indie Year 2021 calendar cover"
                  width={420}
                  height={460}
                  unoptimized
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Right — calendar spread */}
            <div className="overflow-hidden rounded-3xl shadow-xl outline outline-1 -outline-offset-1 outline-black/10">
              <Image
                src={`${A}/pawsome-calendar-spread.webp`}
                alt="Love Indie Year 2021 — illustrated calendar cards of Indian dog breeds"
                width={1400}
                height={700}
                unoptimized
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>


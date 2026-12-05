import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Private preview",
  robots: { index: false, follow: false },
};

const COOKIE = "gk_access";

// Runs ONLY on the server — the password comparison never ships to the client.
async function unlock(formData: FormData) {
  "use server";
  const password = String(formData.get("password") ?? "");
  const SITE_PASSWORD = process.env.SITE_PASSWORD ?? "changeme";
  const SECRET = process.env.GATE_SECRET ?? "gk-dev-secret-token";

  if (password === SITE_PASSWORD) {
    const jar = await cookies();
    jar.set(COOKIE, SECRET, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });
    redirect("/");
  }
  redirect("/unlock?e=1");
}

export default async function Unlock({
  searchParams,
}: {
  searchParams: Promise<{ e?: string }>;
}) {
  const { e } = await searchParams;
  const wrong = e === "1";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0b0b0c] px-5">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="relative w-full max-w-[380px]">
        <div className="flex flex-col items-center text-center">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40">
            <span className="h-3 w-3 rounded-full bg-white" />
          </span>
          <h1
            className="mt-6 text-[26px] font-medium tracking-[-0.02em] text-white"
            style={{ fontFamily: "var(--font-instrument-sans), sans-serif" }}
          >
            Private <span className="serif-accent text-emerald-200">preview</span>
          </h1>
          <p className="mt-2 text-[13.5px] leading-[1.6] text-white/45">
            This site is a work in progress. Enter the password to take a look.
          </p>
        </div>

        <form action={unlock} className="mt-8 flex flex-col gap-3">
          <input
            type="password"
            name="password"
            autoFocus
            required
            placeholder="Password"
            aria-label="Password"
            className={`w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-[15px] text-white placeholder-white/30 outline-none transition-colors focus:border-emerald-300/60 ${
              wrong ? "border-red-400/60" : "border-white/12"
            }`}
          />
          {wrong ? (
            <p className="mono text-[12px] text-red-400/90">Incorrect password — try again.</p>
          ) : null}
          <button
            type="submit"
            className="mt-1 w-full rounded-xl bg-white px-4 py-3 text-[14px] font-medium text-[#0b0b0c] transition-transform active:scale-[0.98]"
          >
            Unlock
          </button>
        </form>

        <p className="mono mt-6 text-center text-[10.5px] uppercase tracking-[0.18em] text-white/25">
          Gayathri Kasilingam
        </p>
      </div>
    </main>
  );
}

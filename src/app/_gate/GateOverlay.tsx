import { unlock } from "./actions";

/* Glass password modal floating over the (blurred) live homepage. */
export default function GateOverlay({ wrong }: { wrong: boolean }) {
  return (
    <div className="gate-open fixed inset-0 z-[200] flex items-center justify-center bg-[rgba(8,20,48,0.16)] px-5 backdrop-blur-[9px]">
      <div className="relative w-full max-w-[400px] rounded-[28px] border border-white/40 bg-white/[0.14] p-[28px] shadow-[0_24px_60px_-18px_rgba(10,20,50,0.55),inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-2xl md:p-[34px]">
        <div className="flex flex-col items-center text-center">
          <span className="flex h-[44px] w-[44px] items-center justify-center rounded-full border border-white/45 bg-white/15">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
          </span>
          <h1 className="mt-5 text-[26px] font-medium tracking-[-0.02em] text-white">
            Private <span className="font-pf font-normal italic">preview</span>
          </h1>
          <p className="mt-2 text-[14px] leading-[1.55] text-white/85">
            This site is a work in progress. Enter the password to take a look.
          </p>
        </div>

        <form action={unlock} className="mt-7 flex flex-col gap-3">
          <input
            type="password"
            name="password"
            autoFocus
            required
            placeholder="Password"
            aria-label="Password"
            className={`w-full rounded-full border bg-white/15 px-5 py-3 text-[15px] text-white placeholder-white/60 outline-none backdrop-blur-md transition-colors focus:border-white/80 focus:bg-white/20 ${
              wrong ? "border-red-300/80" : "border-white/35"
            }`}
          />
          {wrong ? <p className="font-jb pl-2 text-[12px] text-red-100">Incorrect password, try again.</p> : null}
          <button
            type="submit"
            className="mt-1 w-full rounded-full bg-white px-5 py-3 text-[14px] font-medium text-[#1a2230] shadow-[0_8px_20px_-10px_rgba(10,20,50,0.5)] transition hover:opacity-90 active:scale-[0.98]"
          >
            Unlock
          </button>
        </form>

        <p className="font-jb mt-6 text-center text-[10.5px] uppercase tracking-[0.18em] text-white/60">Gayathri Kasilingam</p>
      </div>
    </div>
  );
}

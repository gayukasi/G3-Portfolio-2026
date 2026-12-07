import type { Metadata } from "next";
import { cookies } from "next/headers";
import FigmaHome from "./FigmaHome";
import GateOverlay from "./_gate/GateOverlay";
import { GATE_COOKIE } from "./_gate/constants";

// pre-launch: keep the homepage out of search while the gate is up
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function Home({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const jar = await cookies();
  const unlocked = jar.get(GATE_COOKIE)?.value === (process.env.GATE_SECRET ?? "gk-dev-secret-token");
  const { e } = await searchParams;
  return (
    <>
      <FigmaHome />
      {!unlocked && <GateOverlay wrong={e === "1"} />}
    </>
  );
}

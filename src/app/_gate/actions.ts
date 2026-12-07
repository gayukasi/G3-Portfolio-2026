"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { GATE_COOKIE } from "./constants";

// Runs ONLY on the server — the password comparison never ships to the client.
export async function unlock(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const SITE_PASSWORD = process.env.SITE_PASSWORD ?? "changeme";
  const SECRET = process.env.GATE_SECRET ?? "gk-dev-secret-token";

  if (password === SITE_PASSWORD) {
    const jar = await cookies();
    jar.set(GATE_COOKIE, SECRET, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });
    redirect("/");
  }
  redirect("/?e=1");
}

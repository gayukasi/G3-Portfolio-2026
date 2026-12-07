import { redirect } from "next/navigation";

// The gate now lives on the homepage (glass modal over the blurred site).
export default function Unlock() {
  redirect("/");
}

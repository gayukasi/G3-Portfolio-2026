import type { Metadata } from "next";
import Template from "./Template";

export const metadata: Metadata = {
  title: "Template preview — mistral structure",
  robots: { index: false, follow: false },
};

export default function TemplatePage() {
  return <Template />;
}

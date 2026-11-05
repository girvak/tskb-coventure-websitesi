import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { VenturesExplorer } from "@/components/ventures/VenturesExplorer";

/* Claude Design: "Girisimler" */

export const metadata: Metadata = pageMetadata(
  "/girisimler",
  "Girişimler",
  "İklim, sağlık, eğitim ve afet teknolojilerinde TSKB co-venture ile birlikte inşa ettiğimiz girişimler.",
);


export default function GirisimlerPage() {
  return <VenturesExplorer />;
}

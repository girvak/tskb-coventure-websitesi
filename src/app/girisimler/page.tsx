import type { Metadata } from "next";
import { VenturesExplorer } from "@/components/ventures/VenturesExplorer";

/* Claude Design: "Girisimler" */

export const metadata: Metadata = {
  title: "Girişimler",
  description:
    "İklim, sağlık, eğitim ve afet teknolojilerinde TSKB co-venture ile birlikte inşa ettiğimiz girişimler.",
};

export default function GirisimlerPage() {
  return <VenturesExplorer />;
}

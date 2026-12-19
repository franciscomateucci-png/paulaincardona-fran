import type { Viewport } from "next";
import { MarcoAgenda } from "@/components/agenda/MarcoAgenda";
import "./mini-app.css";
import "./imprimir.css";

// Edge to edge on phones: the bottom bar leaves room for the home indicator by itself (safe areas).
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#e0e4de" };

export default function LayoutRoadmap({ children }: LayoutProps<"/roadmap">) {
  return (
    <MarcoAgenda>
      <div className="mini-app">{children}</div>
    </MarcoAgenda>
  );
}

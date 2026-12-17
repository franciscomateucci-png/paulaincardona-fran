import { MarcoAgenda } from "@/components/agenda/MarcoAgenda";
import "./imprimir.css";

export default function LayoutRoadmap({ children }: LayoutProps<"/roadmap">) {
  return <MarcoAgenda>{children}</MarcoAgenda>;
}

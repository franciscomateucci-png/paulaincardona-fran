import { MarcoAgenda } from "@/components/agenda/MarcoAgenda";

export default function LayoutRoadmap({ children }: LayoutProps<"/roadmap">) {
  return <MarcoAgenda>{children}</MarcoAgenda>;
}

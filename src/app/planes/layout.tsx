import { MarcoAgenda } from "@/components/agenda/MarcoAgenda";

// Internal page for the team: no pixel, so their visits never count as ad traffic.
export default function LayoutPlanes({ children }: LayoutProps<"/planes">) {
  return <MarcoAgenda pixel={false}>{children}</MarcoAgenda>;
}

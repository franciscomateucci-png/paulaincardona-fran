import { MarcoAgenda } from "@/components/agenda/MarcoAgenda";
import { RastreoUtm } from "@/components/registro-webinar/RastreoUtm";
import { SuavizadoScroll } from "@/components/registro-webinar/SuavizadoScroll";

// Same shell as the other landings (fonts, paper, Meta Pixel), plus UTM capture for attribution.
export default function LayoutAplicar({ children }: LayoutProps<"/aplicar">) {
  return (
    <MarcoAgenda>
      <SuavizadoScroll />
      <RastreoUtm />
      {children}
    </MarcoAgenda>
  );
}

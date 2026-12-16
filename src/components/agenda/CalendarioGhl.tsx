import Script from "next/script";
import { CALENDARIO } from "./contenido";

/**
 * GoHighLevel booking widget. form_embed.js listens for the widget's messages and resizes the iframe
 * to its content, which is why the iframe keeps scrolling off and the original id.
 * The min-height holds the space while the widget loads, so the page does not jump.
 */
export function CalendarioGhl() {
  return (
    <>
      <iframe
        src={CALENDARIO.url}
        id={CALENDARIO.idIframe}
        title="Calendario para agendar tu llamada de claridad"
        allow="payment"
        scrolling="no"
        className="block min-h-[640px] w-full overflow-hidden border-0"
      />
      <Script src={CALENDARIO.script} strategy="afterInteractive" />
    </>
  );
}

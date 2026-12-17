import { PAGINA } from "./contenido";

/** Where each step sits in the 2 × 2 grid (clockwise) and the arrow that leads to the next one. */
const PASOS = [
  { lugar: "order-1", flecha: "→", posicion: "-right-[1.4rem] top-1/2 -translate-y-1/2 sm:-right-[2.15rem]" },
  { lugar: "order-2", flecha: "↓", posicion: "-bottom-[1.4rem] left-1/2 -translate-x-1/2 sm:-bottom-[2.15rem]" },
  { lugar: "order-4", flecha: "←", posicion: "-left-[1.4rem] top-1/2 -translate-y-1/2 sm:-left-[2.15rem]" },
  { lugar: "order-3", flecha: "↑", posicion: "-top-[1.4rem] left-1/2 -translate-x-1/2 sm:-top-[2.15rem]" },
];

/** The loop that always brings her back to the same place: four steps in a circle. */
export function Bucle({ pasos }: { pasos: readonly string[] }) {
  return (
    <ol className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-4 sm:gap-8">
      {pasos.map((texto, i) => (
        <li
          key={texto}
          className={`relative flex min-h-36 flex-col justify-center rounded-[18px] border border-tinta bg-papel p-5 sm:min-h-44 sm:p-7 ${PASOS[i].lugar}`}
        >
          <span aria-hidden className="font-display text-3xl font-black leading-none text-acento sm:text-4xl">{i + 1}</span>
          <span className="mt-2 text-[15px] font-semibold leading-snug sm:text-lg">{texto}</span>
          <span
            aria-hidden
            className={`absolute z-10 flex h-7 w-7 items-center justify-center rounded-full bg-tinta text-sm text-crema sm:h-9 sm:w-9 ${PASOS[i].posicion}`}
          >
            {PASOS[i].flecha}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Illustrative curves: the old habit loses weight while the new one gains it. No figures on purpose. */
export function Curvas({ className = "" }: { className?: string }) {
  const { vieja, nueva, hoy, despues, nota } = PAGINA.futuro;
  return (
    <figure className={className}>
      <svg viewBox="0 0 640 260" role="img" aria-label={`${vieja}: baja con el tiempo. ${nueva}: sube con el tiempo.`} className="w-full">
        <path d="M30 20 V220 H620" fill="none" stroke="var(--color-tinta)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M36 60 C 190 70, 270 115, 360 160 S 540 206, 606 208" fill="none" stroke="var(--color-gris)" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
        <path d="M36 206 C 190 202, 270 176, 360 118 S 520 52, 606 46" fill="none" stroke="var(--color-acento)" strokeWidth="5" strokeLinecap="round" />
        <circle cx="606" cy="46" r="8" fill="var(--color-acento)" />
        <g fontSize="20" fontWeight="600">
          <text x="62" y="46" fill="var(--color-gris)">{vieja}</text>
          <text x="588" y="28" textAnchor="end" fill="var(--color-acento)">{nueva}</text>
          <text x="30" y="250" fill="var(--color-tinta)">{hoy}</text>
          <text x="620" y="250" textAnchor="end" fill="var(--color-tinta)">{despues}</text>
        </g>
      </svg>
      <figcaption className="mt-2 text-center text-xs text-gris">{nota}</figcaption>
    </figure>
  );
}

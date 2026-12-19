"use client";

import { useState } from "react";
import { PAGINA } from "./contenido";

type Punto = [number, number];
/** Two cubic curves, one after the other, always moving right. */
type Trazo = [Punto, Punto, Punto, Punto][];

const VIEJA: Trazo = [
  [[36, 70], [190, 80], [270, 125], [360, 170]],
  [[360, 170], [450, 215], [540, 216], [604, 218]],
];
const NUEVA: Trazo = [
  [[36, 216], [190, 212], [270, 186], [360, 128]],
  [[360, 128], [450, 70], [520, 62], [604, 56]],
];
const INICIO = 36;
const FIN = 604;

const dibujar = (trazo: Trazo) => `M${trazo[0][0].join(" ")} ${trazo.map(([, b, c, d]) => `C${b.join(" ")}, ${c.join(" ")}, ${d.join(" ")}`).join(" ")}`;

const bezier = (a: number, b: number, c: number, d: number, t: number) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t ** 2 * c + t ** 3 * d;

/** Height of the curve at «x», by halving the range until it lands on it. */
function altura(trazo: Trazo, x: number) {
  const [a, b, c, d] = trazo.find((tramo) => x <= tramo[3][0]) ?? trazo[trazo.length - 1];
  let desde = 0;
  let hasta = 1;
  for (let i = 0; i < 20; i++) {
    const t = (desde + hasta) / 2;
    if (bezier(a[0], b[0], c[0], d[0], t) < x) desde = t;
    else hasta = t;
  }
  return bezier(a[1], b[1], c[1], d[1], desde);
}

/** The higher the point, the more it weighs. */
const peso = (y: number) => 9 + ((218 - y) / 162) * 12;

/**
 * The old habit loses weight while the new one gains it. She moves the time with her finger, from
 * today to March. Illustrative on purpose: no figures. On paper, the whole drawing.
 */
export function Curvas({ className = "" }: { className?: string }) {
  const { vieja, nueva, hoy, despues, nota, deslizar, etapas } = PAGINA.futuro;
  const [avance, setAvance] = useState(0);
  const x = INICIO + (avance / 100) * (FIN - INICIO);
  const yVieja = altura(VIEJA, x);
  const yNueva = altura(NUEVA, x);
  const etapa = etapas[avance < 40 ? 0 : avance < 70 ? 1 : 2];

  return (
    <figure className={className}>
      <svg viewBox="0 0 640 280" role="img" aria-label={`${vieja}: baja con el tiempo. ${nueva}: sube con el tiempo.`} className="w-full overflow-visible">
        <defs>
          <clipPath id="curvas-recorrido">
            <rect x="0" y="0" width={x} height="280" />
          </clipPath>
        </defs>
        <path d="M30 24 V234 H620" fill="none" stroke="var(--color-tinta)" strokeWidth="1.5" strokeLinecap="round" />
        {/* The whole way, faint (on paper, in full); on top, what has already been walked. */}
        <g className="opacity-20 print:opacity-100">
          <Lineas />
        </g>
        <g clipPath="url(#curvas-recorrido)" className="print:hidden">
          <Lineas />
        </g>
        <g className="print:hidden">
          <circle cx={x} cy={yVieja} r={peso(yVieja)} fill="var(--color-gris)" />
          <circle cx={x} cy={yNueva} r={peso(yNueva)} fill="var(--color-acento)" />
        </g>
        <g fontSize="25" fontWeight="600">
          <text x="66" y="50" fill="var(--color-gris)">{vieja}</text>
          <text x="612" y="34" textAnchor="end" fill="var(--color-acento)">{nueva}</text>
          <text x="30" y="266" fill="var(--color-tinta)">{hoy}</text>
          <text x="620" y="266" textAnchor="end" fill="var(--color-tinta)">{despues}</text>
        </g>
      </svg>
      <div className="print:hidden">
        <input
          type="range"
          min={0}
          max={100}
          value={avance}
          onChange={(e) => setAvance(Number(e.target.value))}
          aria-label={deslizar}
          aria-valuetext={etapa}
          className="deslizador mt-3"
        />
        <p className="mt-1 text-center text-[13px] text-gris">{deslizar}</p>
        <p className="mt-3 min-h-12 text-balance text-center font-semibold leading-snug">{etapa}</p>
      </div>
      <figcaption className="mt-2 text-center text-xs text-gris">{nota}</figcaption>
    </figure>
  );
}

function Lineas() {
  return (
    <>
      <path d={dibujar(VIEJA)} fill="none" stroke="var(--color-gris)" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
      <path d={dibujar(NUEVA)} fill="none" stroke="var(--color-acento)" strokeWidth="6" strokeLinecap="round" />
    </>
  );
}

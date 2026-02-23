import React, { useState } from "react";
import { pros } from "../data/siteData";

export default function Professionals() {
  const [i, setI] = useState(0);
  const current = pros[i];

  const prev = () => setI((v) => (v - 1 + pros.length) % pros.length);
  const next = () => setI((v) => (v + 1) % pros.length);

  return (
    <section id="profesionales" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="text-center">
          <p className="text-sm text-black/60">Nuestros profesionales</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">
            Conoce a María & Aurora
          </h2>
          <p className="mt-3 text-black/60 max-w-2xl mx-auto">
            Dos maquillistas profesionales con enfoque en acabado limpio, duración y
            look fotogénico.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3 items-stretch">
          <div className="lg:col-span-2 overflow-hidden rounded-3xl border border-black/5 bg-black/5 relative">
            <img
              src={current.img}
              alt={current.name}
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-white text-xl font-semibold">{current.name}</p>
              <p className="text-white/80 text-sm">Zona: {current.city}</p>
            </div>

            <button
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 h-11 w-11 rounded-2xl bg-white/90 hover:bg-white transition grid place-items-center"
              aria-label="Anterior"
            >
              ‹
            </button>
            <button
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 h-11 w-11 rounded-2xl bg-white/90 hover:bg-white transition grid place-items-center"
              aria-label="Siguiente"
            >
              ›
            </button>
          </div>

          <div className="rounded-3xl border border-black/5 p-6">
            <p className="text-sm text-black/60">Perfil</p>
            <p className="mt-2 text-xl font-semibold">{current.name}</p>
            <p className="mt-2 text-black/70">{current.bio}</p>

            <div className="mt-6 rounded-2xl bg-black/5 p-4">
              <p className="text-sm font-semibold">Incluye</p>
              <ul className="mt-2 text-sm text-black/70 space-y-1">
                <li>• Preparación de piel</li>
                <li>• Productos profesionales</li>
                <li>• Higiene y herramientas limpias</li>
                <li>• Ajustes según tu evento</li>
              </ul>
            </div>

            <a
              href="#agenda"
              className="mt-6 inline-flex w-full items-center justify-center rounded-2xl px-5 py-3 font-semibold bg-black text-white hover:bg-black/90 transition"
            >
              Agenda con {current.name.split(" ")[0]}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
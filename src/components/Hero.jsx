import React, { useEffect, useMemo, useState } from "react";
import { brand } from "../data/siteData";

// ✅ misma imagen para desktop y mobile (como tú lo tienes)
import heroDesktop from "../assets/hero.png";
import heroMobile from "../assets/hero.png";

function Pill({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs text-white/90 ring-1 ring-white/15">
      {children}
    </span>
  );
}

function Stat({ value, label }) {
  return (
    <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
      <p className="text-2xl font-semibold text-white">{value}</p>
      <p className="text-xs text-white/80 mt-1">{label}</p>
    </div>
  );
}

const LOCALIDADES = ["Villa Benito", "La Venta", "Sánchez Magallanes"];

function waLink(phone, message) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export default function Hero() {
  const [localidad, setLocalidad] = useState("");
  const canSearch = useMemo(() => localidad.trim().length > 0, [localidad]);

  // ✅ TYPING (zona amarilla)
  // ✅ TYPING EN CICLO (escribe → pausa → borra → repite)
const fullTitle = "María & Aurora";
const [typedTitle, setTypedTitle] = useState("");
const [cursor, setCursor] = useState(true);

useEffect(() => {
  let i = 0;
  let dir = 1; // 1 = escribe, -1 = borra
  let paused = false;

  const tick = () => {
    if (paused) return;

    i += dir;

    // escribe
    if (dir === 1) {
      setTypedTitle(fullTitle.slice(0, i));
      if (i >= fullTitle.length) {
        paused = true;
        setTimeout(() => {
          paused = false;
          dir = -1; // empezar a borrar
        }, 900); // pausa al final
      }
      return;
    }

    // borra
    setTypedTitle(fullTitle.slice(0, i));
    if (i <= 0) {
      paused = true;
      setTimeout(() => {
        paused = false;
        dir = 1; // empezar a escribir
      }, 450); // pausa al inicio
    }
  };

  const typing = setInterval(tick, 80); // velocidad
  const blink = setInterval(() => setCursor((v) => !v), 450);

  return () => {
    clearInterval(typing);
    clearInterval(blink);
  };
}, []);

  const msgAgenda = `Hola 👋, quiero agendar una cita.\n\nLocalidad/Zona: *${
    localidad || "(sin seleccionar)"
  }*\nServicio: \nFecha (si ya la tienes): \nHora (si ya la tienes): \n\nGracias 🙌`;

  return (
    <section className="relative overflow-hidden min-h-[100svh] md:min-h-[78vh]">
      {/* Fondo */}
      <div className="absolute inset-0">
        {/* Desktop */}
        <img
          src={heroDesktop}
          alt="Maquillaje profesional"
          className="hidden md:block h-full w-full object-cover object-center"
        />

        {/* Mobile: completa + un poquito más grande */}
        <img
          src={heroMobile}
          alt="Maquillaje profesional"
          className="block md:hidden h-full w-full object-contain object-center bg-[#0b0b0b] scale-[1.12]"
        />

        {/* overlays */}
        <div className="absolute inset-0 bg-black/20 md:bg-black/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/10 md:from-black/75 md:via-black/45 md:to-black/20" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-10 items-center">
          {/* Copy */}
          <div className="text-white">
            <div className="flex flex-wrap gap-2">
              <Pill>✨ Acabado fotogénico</Pill>
              <Pill>🧼 Higiene y kit pro</Pill>
              <Pill>⏱️ Puntuales</Pill>
            </div>

            {/* ✅ ZONA AMARILLA CON ANIMACIÓN REAL */}
            <h1 className="mt-6 text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]">
              <span>{typedTitle}</span>
              <span className="ml-1 text-white/80">{cursor ? "|" : " "}</span>
            </h1>

            <p className="mt-4 max-w-xl text-white/90 text-base md:text-lg leading-relaxed">
              <span className="inline-block rounded-2xl bg-black/25 px-4 py-3 ring-1 ring-white/10 backdrop-blur-sm">
                Maquillaje profesional a domicilio. Look elegante, piel limpia y
                duración real para tu evento.
              </span>
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={waLink(brand.whatsapp, msgAgenda)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-2xl px-6 py-3 font-semibold bg-white text-black hover:bg-white/90 transition"
              >
                Agenda tu cita
              </a>

              <a
                href="#servicios"
                className="inline-flex items-center justify-center rounded-2xl px-6 py-3 font-semibold bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/15 transition"
              >
                Ver servicios
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-3 max-w-lg">
              <Stat value="2" label="Maquillistas profesionales" />
              <Stat value="60–90" label="min por servicio (promedio)" />
              <Stat value="10/10" label="Enfoque: duración + cámara" />
            </div>
          </div>

          {/* Card derecho */}
          <div className="lg:justify-self-end w-full max-w-md">
            <div className="rounded-3xl bg-white/95 p-4 md:p-5 shadow-xl ring-1 ring-black/5">
              <p className="text-sm font-semibold">Agenda por WhatsApp</p>
              <p className="text-xs text-black/55 mt-1">
                Selecciona tu localidad y te atendemos de inmediato.
              </p>

              <div className="mt-4">
                <label className="text-xs font-semibold text-black/60">
                  Localidad
                </label>

                <select
                  className="mt-1 w-full rounded-2xl border border-black/10 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-black/10 bg-white"
                  value={localidad}
                  onChange={(e) => setLocalidad(e.target.value)}
                >
                  <option value="">Selecciona tu localidad</option>
                  {LOCALIDADES.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>

              <a
                href={waLink(brand.whatsapp, msgAgenda)}
                target="_blank"
                rel="noreferrer"
                className={`mt-4 w-full inline-flex items-center justify-center rounded-2xl px-4 py-3 text-sm font-semibold text-white transition ${
                  canSearch
                    ? "bg-black hover:bg-black/90"
                    : "bg-black/30 pointer-events-none"
                }`}
              >
                Agendar por WhatsApp
              </a>

              <div className="mt-4 rounded-2xl bg-black/5 p-3 text-xs text-black/60">
                ✅ Confirmación rápida • 💳 Pago al final o anticipo (opcional)
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
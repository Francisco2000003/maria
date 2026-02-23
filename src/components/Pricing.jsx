import React from "react";

const plans = [
  {
    name: "Social",
    price: "Desde $250",
    desc: "Evento / fiesta / cena.",
    items: ["Preparación de piel", "Maquillaje social", "Sellado y duración", "Retoques rápidos"],
    highlight: false,
  },
  {
    name: "Novia",
    price: "Desde $500",
    desc: "Look premium para tu gran día.",
    items: ["Prueba (opcional)", "Piel larga duración", "Lágrimas/flash-friendly", "Asesoría de estilo"],
    highlight: true,
  },
  {
    name: "Paquete",
    price: "Desde $cotizalo",
    desc: "2 servicios (ej. maquillaje + peinado).",
    items: ["Precio preferente", "Coordinación de tiempos", "Look completo", "Ideal para graduación/XV"],
    highlight: false,
  },
];

function Card({ plan }) {
  return (
    <div
      className={`rounded-3xl border p-7 ${
        plan.highlight
          ? "border-black bg-black text-white shadow-xl"
          : "border-black/10 bg-white"
      }`}
    >
      <p className={`text-sm ${plan.highlight ? "text-white/75" : "text-black/60"}`}>
        Paquete
      </p>
      <h3 className="mt-2 text-2xl font-semibold">{plan.name}</h3>
      <p className={`mt-2 ${plan.highlight ? "text-white/80" : "text-black/60"}`}>
        {plan.desc}
      </p>

      <p className="mt-6 text-3xl font-semibold">{plan.price}</p>
      <p className={`mt-1 text-sm ${plan.highlight ? "text-white/70" : "text-black/50"}`}>
        *Depende de ciudad/traslado y horario
      </p>

      <ul className={`mt-6 space-y-2 text-sm ${plan.highlight ? "text-white/85" : "text-black/70"}`}>
        {plan.items.map((it) => (
          <li key={it}>✓ {it}</li>
        ))}
      </ul>

      <a
        href="#agenda"
        className={`mt-8 inline-flex w-full items-center justify-center rounded-2xl px-5 py-3 font-semibold transition ${
          plan.highlight
            ? "bg-white text-black hover:bg-white/90"
            : "bg-black text-white hover:bg-black/90"
        }`}
      >
        Agendar
      </a>
    </div>
  );
}

export default function Pricing() {
  return (
    <section id="paquetes" className="bg-[#faf7f5]">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="text-center">
          <p className="text-sm text-black/60">Paquetes</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight">
            Elige el paquete ideal
          </h2>
          <p className="mt-3 text-black/60 max-w-2xl mx-auto">
            Puedes pedir cotización exacta por WhatsApp según ciudad, horario y servicio.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {plans.map((p) => (
            <Card key={p.name} plan={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
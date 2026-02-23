import React, { useState } from "react";

const faqs = [
  { q: "¿Cuánto dura el maquillaje?", a: "Depende de piel y clima, pero lo trabajamos para larga duración (evento completo)." },
  { q: "¿Incluye pestañas?", a: "Se puede incluir según el look. Te confirmamos antes de la cita." },
  { q: "¿Cómo es el pago?", a: "Puede ser al finalizar o con anticipo (según disponibilidad/traslado)." },
  { q: "¿Hacen servicio a hotel/oficina?", a: "Sí, con previa confirmación de acceso y tiempo." },
];

function Item({ q, a }) {
  const [open, setOpen] = useState(false);

  return (
    <button
      onClick={() => setOpen((v) => !v)}
      className="w-full text-left rounded-3xl border border-black/10 bg-white p-5 hover:bg-black/[0.02] transition"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="font-semibold">{q}</p>
        <span className="text-black/50">{open ? "—" : "+"}</span>
      </div>
      {open && <p className="mt-3 text-sm text-black/65">{a}</p>}
    </button>
  );
}

export default function Faq() {
  return (
    <section id="faq" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="text-center">
          <p className="text-sm text-black/60">FAQ</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight">
            Preguntas frecuentes
          </h2>
        </div>

        <div className="mt-10 grid gap-4 max-w-3xl mx-auto">
          {faqs.map((f) => (
            <Item key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
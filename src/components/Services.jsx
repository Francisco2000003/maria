import React from "react";
import { services, brand } from "../data/siteData";

function waLink(message) {
  return `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`;
}

function Tag({ children }) {
  return (
    <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] text-white/90 ring-1 ring-white/15">
      {children}
    </span>
  );
}

function ServiceCard({ item }) {
  const msg = `Hola 👋, quiero cotizar el servicio: *${item.title}*.\n\nLocalidad: (elige tu localidad)\nFecha: \nHora: \nDirección aproximada: \n\nGracias 🙌`;

  return (
    <div className="group relative overflow-hidden rounded-3xl bg-black/5 border border-black/5">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={item.img}
          alt={item.title}
          className="h-full w-full object-cover group-hover:scale-[1.04] transition duration-500"
          loading="lazy"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-95" />

      <div className="absolute top-4 left-4 flex gap-2">
        <Tag>Pro</Tag>
        <Tag>Duración</Tag>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-5">
        <p className="text-white text-lg font-semibold">{item.title}</p>
        <p className="text-white/80 text-sm mt-1">{item.desc}</p>

        {/* ✅ Cotizar a WhatsApp */}
        <a
          href={waLink(msg)}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-white/15 transition"
        >
          Cotizar <span className="translate-y-[1px]">→</span>
        </a>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section id="servicios" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-sm text-black/60">Nuestros servicios</p>
            <h2 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight">
              Elige tu look
            </h2>
            <p className="mt-3 text-black/60 max-w-2xl">
              Maquillaje y peinado con enfoque en piel limpia, acabado elegante y duración.
            </p>
          </div>

          <a
            href="#paquetes"
            className="inline-flex items-center justify-center rounded-2xl px-5 py-3 font-semibold bg-black text-white hover:bg-black/90 transition"
          >
            Ver paquetes
          </a>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.title} item={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
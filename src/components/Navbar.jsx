import React from "react";
import { brand } from "../data/siteData";

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#como", label: "Cómo funciona" },
  { href: "#profesionales", label: "Profesionales" },
  { href: "#opiniones", label: "Opiniones" },
  { href: "#paquetes", label: "Paquetes" },
  { href: "#faq", label: "FAQ" },
];

function waLink(message) {
  return `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`;
}

export default function Navbar() {
  const msg = "Hola 👋, quiero agendar una cita con María & Aurora. ¿Tienen disponibilidad?";

  return (
    <header className="sticky top-0 z-50 bg-white/75 backdrop-blur border-b border-black/5">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-2xl bg-black text-white grid place-items-center font-semibold">
            M&A
          </div>
          <div className="leading-tight">
            <p className="font-semibold tracking-tight">María & Aurora</p>
            <p className="text-xs text-black/55 -mt-0.5">Makeup pro a domicilio</p>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-6 text-sm text-black/65">
          {links.map((l) => (
            <a key={l.href} className="hover:text-black transition" href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* ✅ Botón a WhatsApp */}
          <a
            href={waLink(msg)}
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl px-4 py-2 text-sm font-semibold bg-black text-white hover:bg-black/90 transition"
          >
            Agendar
          </a>
        </div>
      </div>
    </header>
  );
}
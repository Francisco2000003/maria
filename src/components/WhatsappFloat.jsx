import React from "react";
import { brand } from "../data/siteData";

export default function WhatsappFloat() {
  const href = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
    "Hola, quiero agendar maquillaje 🙌"
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 h-14 w-14 rounded-2xl bg-green-500 shadow-lg grid place-items-center hover:scale-105 transition"
      aria-label="WhatsApp"
      title="WhatsApp"
    >
      {/* Icono WhatsApp (SVG) */}
      <svg viewBox="0 0 32 32" className="h-7 w-7 fill-white" aria-hidden="true">
        <path d="M19.11 17.47c-.27-.14-1.62-.8-1.87-.9-.25-.09-.43-.14-.61.14-.18.27-.7.9-.86 1.08-.16.18-.32.2-.59.07-.27-.14-1.15-.42-2.19-1.35-.81-.72-1.35-1.6-1.51-1.87-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27s.98 2.64 1.12 2.82c.14.18 1.92 2.93 4.65 4.11.65.28 1.16.45 1.56.58.65.21 1.24.18 1.71.11.52-.08 1.62-.66 1.85-1.29.23-.64.23-1.18.16-1.29-.07-.11-.25-.18-.52-.32z" />
        <path d="M26.67 15.2c0 5.9-4.79 10.67-10.69 10.67-1.87 0-3.7-.5-5.3-1.45L5.33 26.67l1.3-5.08c-.89-1.55-1.36-3.3-1.36-5.07C5.27 10.62 10.06 5.85 15.98 5.85c5.9 0 10.69 4.77 10.69 10.67zm-10.69-12C9.1 3.2 3.33 8.95 3.33 15.82c0 2 .52 3.95 1.5 5.67L3 28.8l7.47-1.95c1.66.9 3.54 1.37 5.51 1.37 6.88 0 12.64-5.75 12.64-12.4C28.62 8.95 22.86 3.2 15.98 3.2z" />
      </svg>
    </a>
  );
}
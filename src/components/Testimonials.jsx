import React, { useMemo, useState } from "react";
import { testimonials } from "../data/siteData";

function Stars({ n }) {
  const stars = Array.from({ length: 5 }, (_, i) => i < n);
  return (
    <div className="flex gap-1">
      {stars.map((on, idx) => (
        <span key={idx} className={on ? "text-yellow-500" : "text-black/20"}>★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [i, setI] = useState(0);
  const current = useMemo(() => testimonials[i], [i]);

  return (
    <section id="opiniones" className="bg-[#faf7f5]">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="text-center">
          <p className="text-sm text-black/60">Nos encanta escucharlas</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">
            La voz de nuestras clientas
          </h2>
        </div>

        <div className="mt-10 max-w-2xl mx-auto rounded-3xl bg-white border border-black/5 p-8 text-center">
          <div className="mx-auto h-16 w-16 rounded-full bg-black/5 grid place-items-center text-2xl">
            👤
          </div>

          <div className="mt-4 flex justify-center">
            <Stars n={current.stars} />
          </div>

          <p className="mt-4 text-black/70 italic">
            “{current.text}”
          </p>

          <p className="mt-4 font-semibold">{current.name}</p>

          <div className="mt-6 flex items-center justify-center gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  idx === i ? "bg-black" : "bg-black/20"
                }`}
                onClick={() => setI(idx)}
                aria-label={`Testimonio ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}